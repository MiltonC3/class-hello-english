// Envío preparado para Google Forms (igual que tu función original)
// Reemplazá URLs y entry IDs por los reales cuando los tengas.

export async function submitToGoogleForms(type, data) {
    if (type === 'attendance') {
        const attendanceFormURL = "https://docs.google.com/forms/d/e/1FAIpQLSdyR_SoGHa8xbuBC_s6InD-ULHM-in6183_2xW6kMr-waiPYQ/formResponse";

        const form = new FormData();
        const [day, month, year] = data.date.split("/");

        // Reemplazá cada entry.XXXXXX por los IDs reales de tu Form:
        form.append('entry.1143082118', data.name);   // Nombre
        form.append('entry.316834268', data.course); // Curso
        form.append('entry.1820576666', data.email);  // Email
        form.append('entry.1305913556', data.phone);  // Teléfono
        form.append("entry.875431158_year", year);   // Año
        form.append("entry.875431158_month", month); // Mes
        form.append("entry.875431158_day", day);     // Dia
        form.append('entry.1565409940', data.class);  // Clase

        console.log('Attendance data ready for Google Forms:', form);
        console.log("Payload →", Object.fromEntries(form.entries()));

        try {
            await fetch(
                attendanceFormURL,
                { method: "POST", mode: "no-cors", body: form }
            );
            console.log("✅ Asistencia enviada (no-cors)");
        } catch (e) {
            console.warn("⚠️ No se pudo confirmar el envío de asistencia (no-cors):", e);
        }

    } else if (type === 'evaluation') {
        const evaluationFormURL = 'https://docs.google.com/forms/d/e/1FAIpQLSfA0umODjZMccc3YFe-OlZzVClC5wn_bvhd83jiWtbuo0djHw/formResponse';

        const form = new FormData();
        const [day, month, year] = data.date.split("/");

        // Reemplazá cada entry.XXXXXX por los IDs reales de tu Form:
        form.append("entry.1432206679_year", year);         // Año
        form.append("entry.1432206679_month", month);       // Mes
        form.append("entry.1432206679_day", day);           // Dia
        form.append('entry.2144242648', data.class);        // Clase
        form.append('entry.737015352', data.rating);        // Rating
        form.append('entry.621807872', data.mostUseful);    // Más útil
        form.append('entry.968123023', data.improvements);  // Mejoras

        console.log('Evaluation data ready for Google Forms:', data);
        console.log("Payload →", Object.fromEntries(form.entries()));

        try {
            await fetch(
                evaluationFormURL,
                { method: "POST", mode: "no-cors", body: form }
            );
            console.log("✅ Valoracion enviada (no-cors)");
        } catch (e) {
            console.warn("⚠️ No se pudo confirmar el envío de valoración (no-cors):", e);
        }
    }
}
