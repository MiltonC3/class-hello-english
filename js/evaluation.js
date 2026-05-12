import {
    evaluationData, currentClassData, setStep, totalSteps, beginEdit, editCtx, endEdit
} from './state.js';
import { qs, qsa, goToStep, updateProgress, toggleButtonState, cancelEditIfNavigatingBack } from './ui.js';
import { submitToGoogleForms } from './forms.js';

export function mountEvaluation() {
    // Rating
    const ratingBtns = qsa('.rating-btn');
    const nextEval1 = qs('#nextEval1');
    ratingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            ratingBtns.forEach(b => {
                b.classList.remove('bg-purple-500', 'border-purple-400');
                b.classList.add('bg-white/10', 'border-white/30');
            });
            btn.classList.remove('bg-white/10', 'border-white/30');
            btn.classList.add('bg-purple-500', 'border-purple-400');
            evaluationData.rating = btn.dataset.rating;
            toggleButtonState(nextEval1, true);
        });
    });
    nextEval1.addEventListener('click', () => {
        if (nextEval1.disabled) return;

        // Si venimos editando "rating" desde confirmación y NO hemos tocado atrás,
        // al continuar volvemos directo a confirmación
        if (editCtx.active && editCtx.flow === 'evaluation' && editCtx.field === 'rating') {
            setStep(4); updateProgress(4, totalSteps); showEvaluationConfirmation(); endEdit(); return;
        }

        setStep(2); updateProgress(2, totalSteps); goToStep('evalStep2');
    });

    // Most useful
    const mostUseful = qs('#mostUseful');
    const nextEval2 = qs('#nextEval2');
    mostUseful.addEventListener('input', () => {
        toggleButtonState(nextEval2, mostUseful.value.trim().length >= 10);
        qs('#mostUsefulCount').textContent = mostUseful.value.length;
    });
    nextEval2.addEventListener('click', () => {
        if (nextEval2.disabled) return;
        evaluationData.mostUseful = mostUseful.value.trim();

        if (editCtx.active && editCtx.flow === 'evaluation' && editCtx.field === 'useful') {
            setStep(4); updateProgress(4, totalSteps); showEvaluationConfirmation(); endEdit(); return;
        }

        setStep(3); updateProgress(3, totalSteps); goToStep('evalStep3');
    });

    // Improvements
    const improvements = qs('#improvements');
    const nextEval3 = qs('#nextEval3');
    improvements.addEventListener('input', () => {
        toggleButtonState(nextEval3, improvements.value.trim().length >= 10);
        qs('#improvementsCount').textContent = improvements.value.length;
    });
    nextEval3.addEventListener('click', () => {
        if (nextEval3.disabled) return;
        evaluationData.improvements = improvements.value.trim();
        evaluationData.date = currentClassData.date;
        evaluationData.class = currentClassData.class;

        if (editCtx.active && editCtx.flow === 'evaluation' && editCtx.field === 'improv') {
            setStep(4); updateProgress(4, totalSteps); showEvaluationConfirmation(); endEdit(); return;
        }

        setStep(4); updateProgress(4, totalSteps); showEvaluationConfirmation();
    });

    // Ediciones en confirmación (ahora usando contexto en lugar de handlers temporales)
    qs('#evalEditRating').addEventListener('click', () => {
        beginEdit('evaluation', 'rating');
        setStep(3); updateProgress(3, totalSteps); goToStep('evalStep1');
    });

    qs('#evalEditUseful').addEventListener('click', () => {
        beginEdit('evaluation', 'useful');
        setStep(3); updateProgress(3, totalSteps); goToStep('evalStep2');
    });

    qs('#evalEditImprovements').addEventListener('click', () => {
        beginEdit('evaluation', 'improv');
        setStep(3); updateProgress(3, totalSteps); goToStep('evalStep3');
    });

    // Submit evaluación
    qs('#submitEvaluation').addEventListener('click', () => {
        showSuccess('evaluation');
    });
}

function showEvaluationConfirmation() {
    qs('#evalConfirmDate').textContent = evaluationData.date;
    qs('#evalConfirmClass').textContent = evaluationData.class;
    qs('#evalConfirmRating').textContent = `${evaluationData.rating}/5 estrellas`;
    qs('#evalConfirmUseful').textContent = evaluationData.mostUseful;
    qs('#evalConfirmImprovements').textContent = evaluationData.improvements;
    goToStep('evalStep4');
}

function showSuccess(kind) {
    const successMessage = qs('#successMessage');
    const successDetails = qs('#successDetails');

    if (kind === 'evaluation') {
        submitToGoogleForms('evaluation', evaluationData);
        successMessage.textContent = 'Tu valoración ha sido enviada';
        successDetails.innerHTML = `
        <div class="text-left space-y-3">
          <div class="border-b border-white/10 pb-2">
            <p class="text-white"><span class="text-white/60">Fecha:</span> <span class="font-semibold">${evaluationData.date}</span></p>
            <p class="text-white"><span class="text-white/60">Clase:</span> <span class="font-semibold" style="-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">${evaluationData.class}</span></p>
            <p class="text-white"><span class="text-white/60">Calificación:</span> <span class="font-semibold">${evaluationData.rating}/5 estrellas</span></p>
          </div>
          <div class="space-y-2">
            <div>
              <p class="text-white/60 text-sm">Más útil:</p>
              <div class="text-white text-sm max-h-16 overflow-y-auto break-words bg-white/5 rounded-lg p-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">${evaluationData.mostUseful}</div>
            </div>
            <div>
              <p class="text-white/60 text-sm">Mejoras sugeridas:</p>
              <div class="text-white text-sm max-h-16 overflow-y-auto break-words bg-white/5 rounded-lg p-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">${evaluationData.improvements}</div>
            </div>
          </div>
        </div>
      `;
    }
    goToStep('successStep');
}
