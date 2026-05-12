import {
    classCodes, currentMode, totalSteps, currentStep,
    formData, evaluationData, currentClassData,
    setMode, setTotal, setStep, setCurrentClassData, resetFormData, editCtx
} from './state.js';
import {
    qs, showCodeEntry, showClassMenu, startAttendanceFlow, startEvaluationFlow,
    toggleButtonState, updateProgress, generateRandomPhonePlaceholder, goToStep,
    cancelEditIfNavigatingBack
} from './ui.js';
import { mountAttendance } from './attendance.js';
import { mountEvaluation } from './evaluation.js';

document.addEventListener('DOMContentLoaded', () => {
    // Inicio
    showCodeEntry();
    generateRandomPhonePlaceholder();

    // Code entry
    const codeInput = qs('#classCode');
    const validateCodeBtn = qs('#validateCode');

    codeInput.addEventListener('input', () => {
        codeInput.value = codeInput.value.replace(/[^0-9]/g, '');
        const ok = codeInput.value.length === 4;
        validateCodeBtn.disabled = !ok;
        toggleButtonState(validateCodeBtn, ok);
        qs('#codeError').classList.add('hidden');
    });

    validateCodeBtn.addEventListener('click', () => {
        const code = codeInput.value;
        if (classCodes[code]) {
            setCurrentClassData(classCodes[code]);
            showClassMenu(currentClassData);
        } else {
            qs('#codeError').classList.remove('hidden');
            codeInput.value = '';
            validateCodeBtn.disabled = true;
            toggleButtonState(validateCodeBtn, false);
        }
    });

    // Menú principal
    qs('#attendanceBtn').addEventListener('click', () => {
        setMode('attendance'); setTotal(4);
        startAttendanceFlow(totalSteps);
    });

    qs('#evaluationBtn').addEventListener('click', () => {
        setMode('evaluation'); setTotal(4);
        startEvaluationFlow(totalSteps);
    });

    qs('#changeCodeBtn').addEventListener('click', () => {
        resetAll();
        showCodeEntry();
    });

    // Navegación atrás / salir

    // Asistencia: desde Step 1 → volver al menú SIN resetear
    qs('#backFromStep1').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        showClassMenu(currentClassData);
    });

    // Asistencia: volver un paso atrás (manteniendo lo ya cargado)
    qs('#backFromStep2').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        setStep(1); updateProgress(1, totalSteps); goToStep('step1');
    });
    qs('#backFromStep3').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        setStep(2); updateProgress(2, totalSteps); goToStep('step2');
    });

    // Evaluacion: desde Step 1 → volver al menú SIN resetear
    qs('#backFromEvalStep1').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        showClassMenu(currentClassData);
    });

    // Evaluación: volver un paso atrás (manteniendo lo ya cargado)
    qs('#backFromEvalStep2').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        setStep(1); updateProgress(1, totalSteps); goToStep('evalStep1');
    });
    qs('#backFromEvalStep3').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        setStep(2); updateProgress(2, totalSteps); goToStep('evalStep2');
    });

    // Salir desde confirmación de asistencia (NO resetea datos escritos)
    qs('#exitFromStep4TopRight').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        showClassMenu(currentClassData);
    });

    // Salir desde confirmación de evaluación (NO resetea)
    qs('#exitFromEvalStep4TopRight').addEventListener('click', () => {
        cancelEditIfNavigatingBack();
        showClassMenu(currentClassData);
    });

    // Éxito -> Volver al menú (esta sí limpia si querés empezar de cero)
    qs('#backToMenu').addEventListener('click', () => {
        resetUIButKeepClass();
        showClassMenu(currentClassData);
    });

    // Montar flujos
    mountAttendance();
    mountEvaluation();
});

function resetAll() {
    resetFormData();
    setCurrentClassData(null);

    const codeInput = qs('#classCode');
    const validateCodeBtn = qs('#validateCode');

    if (codeInput) codeInput.value = '';
    if (validateCodeBtn) {
        validateCodeBtn.disabled = true;
        toggleButtonState(validateCodeBtn, false);
    }
    qs('#codeError')?.classList.add('hidden');

    // Limpieza de inputs
    const nameInput = qs('#fullName');
    const emailInput = qs('#email');
    const phoneInput = qs('#phone');
    const mostUsefulInput = qs('#mostUseful');
    const improvementsInput = qs('#improvements');

    if (nameInput) nameInput.value = '';
    if (emailInput) emailInput.value = '';
    if (phoneInput) phoneInput.value = '';
    if (mostUsefulInput) mostUsefulInput.value = '';
    if (improvementsInput) improvementsInput.value = '';

    // Deshabilitar botones
    ['#nextStep1', '#nextStep2', '#nextEval1', '#nextEval2', '#nextEval3'].forEach(sel => {
        const btn = qs(sel);
        if (btn) { btn.disabled = true; toggleButtonState(btn, false); }
    });

    // Reset rating UI
    document.querySelectorAll('.rating-btn').forEach(b => {
        b.classList.remove('bg-purple-500', 'border-purple-400');
        b.classList.add('bg-white/10', 'border-white/30');
    });

    setStep(1); updateProgress(1, totalSteps);
}

// Limpia inputs/estado y re-deshabilita botones, pero conserva la clase actual
function resetUIButKeepClass() {
    const savedClass = currentClassData;   // guardamos la clase actual
    resetAll();                            // limpia todo (inputs, botones, ratings, pasos, etc.)
    setCurrentClassData(savedClass);       // restauramos la clase
}
