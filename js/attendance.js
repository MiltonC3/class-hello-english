import {
    formData, currentClassData, setStep, totalSteps, editCtx, beginEdit, endEdit
} from './state.js';
import { qs, goToStep, updateProgress, toggleButtonState, renderEditAffordances } from './ui.js';
import { submitToGoogleForms } from './forms.js';

export function mountAttendance() {
    // Step 1
    const nameInput = qs('#fullName');
    const nextStep1 = qs('#nextStep1');
    nameInput.addEventListener('input', () => {
        toggleButtonState(nextStep1, nameInput.value.trim().length >= 2);
    });
    nextStep1.addEventListener('click', () => {
        if (nextStep1.disabled) return;
        formData.name = nameInput.value.trim();
        setStep(2);
        updateProgress(2, totalSteps);
        goToStep('step2');
    });

    // Step 2 (EMAIL)
    const emailInput = qs('#email');
    const nextStep2 = qs('#nextStep2');
    emailInput.addEventListener('input', () => {
        const valid = emailInput.value.includes('@') && emailInput.value.includes('.') && emailInput.value.length >= 5;
        toggleButtonState(nextStep2, valid);
    });
    nextStep2.addEventListener('click', () => {
        if (nextStep2.disabled) return;
        formData.email = emailInput.value.trim();

        // — Caso especial: venimos desde confirmación a EDITAR email —
        if (editCtx.active && editCtx.flow === 'attendance' && editCtx.field === 'email') {
            // Si el usuario decide "Continuar" acá, volvemos directo a confirmación
            setStep(4);
            updateProgress(4, totalSteps);
            showConfirmation();
            endEdit(); // fin del modo edición
            return;
        }

        // Flujo normal
        setStep(3);
        updateProgress(3, totalSteps);
        goToStep('step3');
    });

    // Step 3: Phone input
    const phoneInput = qs('#phone');
    const nextStep3 = qs('#nextStep3');
    const phoneHint = qs('#phoneHint');

    phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/\D/g, '');
        const value = phoneInput.value.trim();
        const length = value.length;
        const isValid = length === 0 || length >= 10;
        nextStep3.disabled = !isValid;
        toggleButtonState(nextStep3, isValid);
        phoneHint.classList.add('hidden');
    });

    phoneInput.addEventListener('blur', () => {
        const value = phoneInput.value.trim();
        if (value.length > 0 && value.length < 10) {
            phoneHint.classList.remove('hidden');
        } else {
            phoneHint.classList.add('hidden');
        }
    });

    nextStep3.addEventListener('click', () => {
        if (nextStep3.disabled) return;
        formData.phone = phoneInput.value.trim();
        formData.date = currentClassData.date;
        formData.course = currentClassData.course;
        formData.class = currentClassData.class;
        setStep(4);
        updateProgress(4, totalSteps);
        showConfirmation();
        if (editCtx.active) endEdit();
    });

    // Ediciones en confirmación
    const next1 = nextStep1, next2 = nextStep2, next3 = nextStep3;

    qs('#editName').addEventListener('click', () => {
        setStep(3); updateProgress(3, totalSteps); goToStep('step1');
        const handler = () => {
            if (next1.disabled) return;
            formData.name = nameInput.value.trim();
            setStep(4); updateProgress(4, totalSteps); showConfirmation();
            next1.removeEventListener('click', handler);
        };
        next1.addEventListener('click', handler);
    });

    qs('#editEmail').addEventListener('click', () => {
        // Activamos contexto de edición; si NO hay teléfono, habilitamos la flecha →
        const noPhone = !formData.phone || formData.phone.trim() === '';
        beginEdit('attendance', 'email', { skipPhoneShortcut: noPhone });

        setStep(3); updateProgress(3, totalSteps); goToStep('step2');
        // Inyecta la flecha si corresponde (solo asistencia/email/sin teléfono)
        renderEditAffordances();

        // NOTA: ya no usamos handler temporal. El botón "Continuar" (nextStep2)
        // detecta editCtx y regresa directo a confirmación si corresponde.
    });

    qs('#editPhone').addEventListener('click', () => {
        setStep(3); updateProgress(3, totalSteps); goToStep('step3');
        const handler = () => {
            formData.phone = phoneInput.value.trim();
            setStep(4); updateProgress(4, totalSteps); showConfirmation();
            next3.removeEventListener('click', handler);
        };
        next3.addEventListener('click', handler);
    });

    // Submit asistencia
    qs('#submitForm').addEventListener('click', () => {
        showSuccess('attendance');
    });

    // Enter keys
    nameInput.addEventListener('keypress', (e) => { if (e.key === 'Enter' && !nextStep1.disabled) nextStep1.click(); });
    emailInput.addEventListener('keypress', (e) => { if (e.key === 'Enter' && !nextStep2.disabled) nextStep2.click(); });
    phoneInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') nextStep3.click(); });
}

function showConfirmation() {
    qs('#confirmName').textContent = formData.name;
    qs('#confirmCourse').textContent = formData.course;
    qs('#confirmEmail').textContent = formData.email;
    qs('#confirmPhone').textContent = formData.phone || 'No proporcionado';
    qs('#confirmDate').textContent = formData.date;
    qs('#confirmClass').textContent = formData.class;

    const phoneRow = qs('#confirmPhone')?.closest('.flex');
    if (phoneRow) { phoneRow.style.display = formData.phone ? 'flex' : 'none'; }

    goToStep('step4');
}

function showSuccess(kind) {
    const successMessage = qs('#successMessage');
    const successDetails = qs('#successDetails');

    if (kind === 'attendance') {
        submitToGoogleForms('attendance', formData);
        successMessage.textContent = 'Tu asistencia ha sido registrada';
        successDetails.innerHTML = `
        <div class="text-left space-y-2">
          <p class="text-white"><span class="text-white/60">Nombre y Apellido:</span> <span class="font-semibold" style="-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">${formData.name}</span></p>
          <p class="text-white"><span class="text-white/60">Curso:</span> <span class="font-semibold" style="-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">${formData.course}</span></p>
          <p class="text-white"><span class="text-white/60">Email:</span> <span class="font-semibold" style="-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">${formData.email}</span></p>
          ${formData.phone ? `<p class="text-white"><span class="text-white/60">Teléfono:</span> <span class="font-semibold" style="-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">${formData.phone}</span></p>` : ''}
          <p class="text-white"><span class="text-white/60">Fecha:</span> <span class="font-semibold">${formData.date}</span></p>
          <p class="text-white"><span class="text-white/60">Clase:</span> <span class="font-semibold" style="-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">${formData.class}</span></p>
        </div>
      `;
    }
    goToStep('successStep');
}
