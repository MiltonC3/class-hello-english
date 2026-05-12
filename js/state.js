// Estado global + códigos de clase (idénticos a tu HTML)
export let currentStep = 1;
export let totalSteps = 4; // 4 pasos: nombre, email, teléfono, confirmación
export let formData = {};
export let evaluationData = {};
export let currentMode = 'attendance'; // 'attendance' | 'evaluation'
export let currentClassData = null;

// setters (para evitar re-asignar imports por referencia en otros módulos)
export const setStep = (n) => (currentStep = n);
export const setTotal = (n) => (totalSteps = n);
export const setMode = (m) => (currentMode = m);
export const setCurrentClassData = (d) => (currentClassData = d);
export const resetFormData = () => { formData = {}; evaluationData = {}; currentStep = 1; };

export const classCodes = {
    // 2° Biologia
    '4182': { date: '22/09/2025', class: 'Clase 1 - Introducción', course: '2° Biología' },
    '7396': { date: '06/10/2025', class: 'Clase 2 - Aprender haciendo', course: '2° Biología' },
    // 3° Biologia
    '5621': { date: '08/10/2025', class: 'Clase 1 - Aprender lo digital', course: '3° Biología' },
    // 4° Biologia
    '9043': { date: '08/10/2025', class: 'Clase 1 - Aprender lo digital', course: '4° Biología' },

    // 3° Historia
    '2817': { date: '07/10/2025', class: 'Clase 1 - Aprender lo digital', course: '3° Historia' },
    // 4° Historia
    '6539': { date: '15/07/2025', class: 'Clase 1 - Introducción', course: '4° Historia' },
    '7954': { date: '23/09/2025', class: 'Clase 2 - Aprender haciendo', course: '4° Historia' },
    '1276': { date: '07/10/2025', class: 'Clase 3 - Aprender haciendo', course: '4° Historia' },

    // 3° Educación Especial
    '4685': { date: '08/10/2025', class: 'Clase 1 - Aprender lo digital', course: '3° Educación Especial' },
    // 4° Educación Especial
    '8362': { date: '08/10/2025', class: 'Clase 1 - Aprender lo digital', course: '4° Educación Especial' },

    // 2° Tecnicatura
    '7890': { date: '07/10/2025', class: 'Clase 1 - Aprender lo digital', course: '2° Tecnicatura' },
    // 3° Tecnicatura
    '5908': { date: '08/10/2025', class: 'Clase 1 - Aprender lo digital', course: '3° Tecnicatura' },
};

// ===================== CONTEXTO DE EDICIÓN =====================
// Sirve para saber si venimos desde confirmación a editar un campo y, si el usuario
// toca "atrás", cancelar el "salto directo" de vuelta a confirmación.
export const editCtx = {
    active: false,          // ¿estamos editando un campo viniendo desde confirmación?
    flow: null,             // 'attendance' | 'evaluation'
    field: null,            // 'name' | 'email' | 'phone' | 'rating' | 'useful' | 'improv'
    skipPhoneShortcut: false // (solo asistencia/email) true si NO había teléfono y habilitamos la flecha →
};

export function beginEdit(flow, field, opts = {}) {
    editCtx.active = true;
    editCtx.flow = flow;
    editCtx.field = field;
    editCtx.skipPhoneShortcut = !!opts.skipPhoneShortcut;
}

export function endEdit() {
    editCtx.active = false;
    editCtx.flow = null;
    editCtx.field = null;
    editCtx.skipPhoneShortcut = false;
}

    // 3421  
    // 8719  
    // 2054  
    // 6198  
    // 7540  
    // 9835  
    // 1407  
    // 2673  
    // 4512  
    // 3968  
    // 8205  
    // 5374  
    // 6981  
    // 9246  
    // 1783  
    // 3059  
    // 8627  
    // 4930  
    // 7114

