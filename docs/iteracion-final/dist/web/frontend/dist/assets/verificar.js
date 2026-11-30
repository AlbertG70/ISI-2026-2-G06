import { t as api } from "./app-RHwywd-C.js";
import { o as el, p as mostrarErrores, r as avisar, t as $ } from "./ui-CCfm20Pj.js";

const MAX_ARCHIVO = 20 * 1024 * 1024;
let pestanaActiva = 'texto';

function obtenerTokenSesion() {
    return localStorage.getItem('dagaz.token') || sessionStorage.getItem('dagaz.token');
}

function activarPestana(nombre) {
    pestanaActiva = nombre;
    document.querySelectorAll('[role="tab"]').forEach((tab) => {
        const activa = tab.dataset.pestana === nombre;
        tab.setAttribute('aria-selected', String(activa));
        tab.tabIndex = activa ? 0 : -1;
    });
    document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
        panel.hidden = panel.dataset.panel !== nombre;
    });
}

function iniciarPestanas() {
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => activarPestana(tab.dataset.pestana));
        tab.addEventListener('keydown', (e) => {
            if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
            const siguiente = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
            activarPestana(siguiente.dataset.pestana);
            siguiente.focus();
        });
    });
}

function iniciarArchivo() {
    const input = $('#archivo');
    const zona = $('#zona-archivo');
    const nombre = $('#archivo-nombre');
    if (!input || !zona) return;

    const mostrar = () => {
        const archivo = input.files?.[0];
        nombre.textContent = archivo ? `📄 ${archivo.name} (${(archivo.size / 1048576).toFixed(1)} MB)` : '';
        nombre.hidden = !archivo;
    };
    input.addEventListener('change', mostrar);

    ['dragenter', 'dragover'].forEach((ev) =>
        zona.addEventListener(ev, (e) => {
            e.preventDefault();
            zona.classList.add('border-tinta', 'bg-neutro-bg');
        }),
    );
    ['dragleave', 'drop'].forEach((ev) =>
        zona.addEventListener(ev, (e) => {
            e.preventDefault();
            zona.classList.remove('border-tinta', 'bg-neutro-bg');
        }),
    );
    zona.addEventListener('drop', (e) => {
        if (e.dataTransfer?.files?.length) {
            input.files = e.dataTransfer.files;
            mostrar();
        }
    });
}

function construirPeticion(formulario) {
    const datos = new FormData(formulario);

    if (pestanaActiva === 'texto') {
        const texto = String(datos.get('contenido_original') || '').trim();
        if (texto.length < 10) return { error: ['contenido_original', 'Escriba al menos 10 caracteres.'] };
        return { cuerpo: { tipo_entrada: 'texto', contenido_original: texto } };
    }

    if (pestanaActiva === 'url') {
        const url = String(datos.get('url_origen') || '').trim();
        try {
            const u = new URL(url);
            if (!['http:', 'https:'].includes(u.protocol)) throw new Error();
        } catch {
            return { error: ['url_origen', 'Ingrese un enlace válido que empiece por https://'] };
        }
        return { cuerpo: { tipo_entrada: 'url', url_origen: url } };
    }

    const archivo = datos.get('archivo');
    if (!(archivo instanceof File) || !archivo.size) return { error: ['archivo', 'Seleccione una imagen o un audio.'] };
    if (archivo.size > MAX_ARCHIVO) return { error: ['archivo', 'El archivo supera el máximo de 20 MB.'] };

    const esImagen = archivo.type.startsWith('image/');
    const esAudio = archivo.type.startsWith('audio/');
    if (!esImagen && !esAudio) return { error: ['archivo', 'Solo se admiten imágenes o notas de voz.'] };

    const descripcion = String(datos.get('descripcion_archivo') || '').trim();
    if (descripcion.length < 10) {
        return { error: ['descripcion_archivo', 'Describa en al menos 10 caracteres qué dice el archivo.'] };
    }

    const cuerpo = new FormData();
    cuerpo.append('tipo_entrada', esImagen ? 'imagen' : 'audio');
    cuerpo.append('contenido_original', descripcion);
    cuerpo.append('archivo', archivo);
    return { cuerpo };
}

// ─── GESTOR DEL PROCESO DE PENSAMIENTO (THINKING PROCESS) ───────────────────
function crearGestorPensamiento() {
    let faseContenedor = $('#fase-procesando');
    let contenedorLogs = $('#pensamiento-logs');
    let labelProgreso = $('#streaming-progreso-label');
    let numProgreso = $('#streaming-progreso-num');
    let barProgreso = $('#streaming-progreso-bar');
    let timerEtiqueta = $('#pensamiento-timer');
    let tokenBox = $('#streaming-token-box');
    let tokenText = $('#streaming-token-text');

    // Inyección dinámica si el HTML aún contiene la estructura antigua
    if (faseContenedor && !contenedorLogs) {
        faseContenedor.innerHTML = `
            <div class="mb-4 inline-flex items-center justify-center p-3 rounded-full bg-slate-900 border border-slate-700 shadow-md">
                <span class="inline-block w-4 h-4 rounded-full bg-emerald-400 animate-ping" aria-hidden="true"></span>
            </div>
            <h2 class="text-2xl font-extrabold text-tinta mb-1">Proceso de Pensamiento y Razonamiento Fáctico</h2>
            <p class="text-sm text-tinta-suave max-w-lg mx-auto mb-4">
                Cadena de razonamiento (Chain-of-Thought) en vivo: Análisis de premisas, consulta al Grafo de 80 fuentes de Neon y deliberación multi-modelo.
            </p>
            <div class="max-w-xl mx-auto mb-4">
                <div class="flex justify-between items-center text-xs font-mono font-semibold text-tinta-suave mb-1">
                    <span id="streaming-progreso-label">Inicializando motor de inferencia...</span>
                    <span id="streaming-progreso-num" class="text-emerald-600 font-bold">10%</span>
                </div>
                <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden border border-slate-300">
                    <div id="streaming-progreso-bar" class="bg-emerald-500 h-2 rounded-full transition-all duration-300" style="width: 10%"></div>
                </div>
            </div>
            <div class="max-w-xl mx-auto bg-slate-950 border border-slate-800 rounded-xl p-4 text-left shadow-xl">
                <div class="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                    <div class="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                        <span class="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
                        Pensamiento del Sistema & Agentes LLM
                    </div>
                    <span id="pensamiento-timer" class="text-[11px] font-mono text-slate-400">Razonando...</span>
                </div>
                <div id="pensamiento-logs" class="font-mono text-xs text-slate-300 space-y-2 max-h-56 overflow-y-auto pr-1 leading-relaxed">
                    <div class="text-slate-500">[0.0s] [SISTEMA] Iniciando canal reactivo SSE con motor Raiden...</div>
                </div>
                <div id="streaming-token-box" class="mt-3 pt-3 border-t border-slate-800/80" hidden>
                    <div class="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400 mb-1 flex items-center gap-2">
                        <span class="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                        Dictamen Preliminar en Generación:
                    </div>
                    <p id="streaming-token-text" class="font-sans text-xs text-slate-100 italic leading-normal bg-slate-900/90 p-2.5 rounded-lg border border-slate-800"></p>
                </div>
            </div>
        `;

        contenedorLogs = $('#pensamiento-logs');
        labelProgreso = $('#streaming-progreso-label');
        numProgreso = $('#streaming-progreso-num');
        barProgreso = $('#streaming-progreso-bar');
        timerEtiqueta = $('#pensamiento-timer');
        tokenBox = $('#streaming-token-box');
        tokenText = $('#streaming-token-text');
    }

    const tiempoInicio = Date.now();
    if (contenedorLogs) contenedorLogs.innerHTML = '';
    if (tokenBox) tokenBox.hidden = true;
    if (tokenText) tokenText.textContent = '';

    const intervalTimer = setInterval(() => {
        if (!timerEtiqueta) return;
        const segundos = ((Date.now() - tiempoInicio) / 1000).toFixed(1);
        timerEtiqueta.textContent = `Razonando (${segundos}s)...`;
    }, 100);

    const agregarLog = (tag, mensaje, colorTag = 'text-emerald-400') => {
        if (!contenedorLogs) return;
        const segundos = ((Date.now() - tiempoInicio) / 1000).toFixed(1);
        const div = document.createElement('div');
        div.className = 'flex items-start gap-1.5 transition-opacity duration-200';
        div.innerHTML = `<span class="text-slate-500 shrink-0">[+${segundos}s]</span> <span class="${colorTag} font-bold shrink-0">[${tag}]</span> <span class="text-slate-200">${mensaje}</span>`;
        contenedorLogs.appendChild(div);
        contenedorLogs.scrollTop = contenedorLogs.scrollHeight;
    };

    const actualizarProgreso = (porcentaje, etiqueta) => {
        const p = Math.min(100, Math.max(5, Number(porcentaje) || 10));
        if (barProgreso) barProgreso.style.width = `${p}%`;
        if (numProgreso) numProgreso.textContent = `${p}%`;
        if (labelProgreso && etiqueta) labelProgreso.textContent = etiqueta;
    };

    return {
        agregarLog,
        actualizarProgreso,
        agregarToken(chunk) {
            if (tokenBox && tokenBox.hidden) tokenBox.hidden = false;
            if (tokenText) {
                tokenText.textContent += chunk;
                if (contenedorLogs) contenedorLogs.scrollTop = contenedorLogs.scrollHeight;
            }
        },
        finalizar(mensaje = 'Razonamiento completado con éxito.') {
            clearInterval(intervalTimer);
            if (timerEtiqueta) timerEtiqueta.textContent = '✓ Concluido';
            actualizarProgreso(100, mensaje);
            agregarLog('SÍNTESIS', 'Veredicto emitido y persistido en la base de datos.', 'text-cyan-400');
        },
        detenerTimer() {
            clearInterval(intervalTimer);
        }
    };
}

async function procesarConStreaming(cuerpo, gestor) {
    if (!('ReadableStream' in window) || !('TextDecoder' in window)) {
        throw new Error('Streaming no soportado en este navegador.');
    }

    const token = obtenerTokenSesion();
    const headers = { Accept: 'text/event-stream' };
    if (token) headers.Authorization = `Bearer ${token}`;

    let bodyData;
    if (cuerpo instanceof FormData) {
        bodyData = cuerpo;
    } else {
        headers['Content-Type'] = 'application/json';
        bodyData = JSON.stringify(cuerpo);
    }

    gestor.agregarLog('CONEXIÓN', 'Estableciendo canal reactivo SSE con DAGAZ...', 'text-slate-400');

    const res = await fetch('/api/v1/verificacion/stream', {
        method: 'POST',
        headers,
        body: bodyData,
    });

    if (!res.ok) {
        const errorJson = await res.json().catch(() => ({}));
        throw new Error(errorJson.mensaje || `Error en el servidor (${res.status})`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let finalRecibido = null;

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const bloques = buffer.split('\n\n');
        buffer = bloques.pop() || '';

        for (const bloque of bloques) {
            if (!bloque.trim()) continue;
            let evento = 'message';
            let data = '';

            for (const linea of bloque.split('\n')) {
                if (linea.startsWith('event: ')) evento = linea.substring(7).trim();
                else if (linea.startsWith('data: ')) data = linea.substring(6).trim();
            }

            if (!data) continue;

            let parsed = data;
            try { parsed = JSON.parse(data); } catch {}

            const progreso = Number(parsed?.progreso) || 20;
            const mensaje = parsed?.mensaje || '';

            if (evento === 'inicio') {
                gestor.actualizarProgreso(progreso, mensaje);
                gestor.agregarLog('SISTEMA', mensaje, 'text-blue-400');
            } else if (evento === 'paso') {
                gestor.actualizarProgreso(progreso, mensaje);
                const etapa = (parsed?.etapa || 'PROCESO').toUpperCase();
                gestor.agregarLog(etapa, mensaje, 'text-emerald-400');
            } else if (evento === 'idioma') {
                gestor.actualizarProgreso(progreso, mensaje);
                gestor.agregarLog('INTERLINGÜE', mensaje, 'text-purple-400');
            } else if (evento === 'afirmaciones') {
                gestor.actualizarProgreso(progreso, mensaje);
                const lista = Array.isArray(parsed?.afirmaciones) ? parsed.afirmaciones.map(a => `«${a}»`).join(', ') : '';
                gestor.agregarLog('ATÓMICO', `${mensaje} ${lista ? `[${lista}]` : ''}`, 'text-amber-400');
            } else if (evento === 'fuentes') {
                gestor.actualizarProgreso(progreso, mensaje);
                const nombres = Array.isArray(parsed?.fuentes) ? parsed.fuentes.map(f => `${f.nombre} (${f.credibilidad}%)`).join(', ') : '';
                gestor.agregarLog('RAG_GRAFO', `${mensaje} ${nombres ? `→ Fuentes: ${nombres}` : ''}`, 'text-teal-400');
            } else if (evento === 'archive') {
                gestor.actualizarProgreso(progreso, mensaje);
                gestor.agregarLog('WAYBACK', mensaje, 'text-indigo-400');
            } else if (evento === 'sesgo') {
                gestor.actualizarProgreso(progreso, mensaje);
                gestor.agregarLog('SESGO', `${mensaje} [Score: ${parsed?.sesgo_score ?? 0}]`, 'text-yellow-400');
            } else if (evento === 'consejo') {
                gestor.actualizarProgreso(progreso, mensaje);
                gestor.agregarLog('CONSEJO_IA', mensaje, 'text-pink-400');
            } else if (evento === 'sintesis') {
                gestor.actualizarProgreso(progreso, mensaje);
                gestor.agregarLog('VEREDICTO', `Dictamen: ${parsed?.tipo_veredicto} (${parsed?.confianza}% confianza). Generando fundamentación...`, 'text-cyan-400');
            } else if (evento === 'token') {
                gestor.agregarToken(parsed?.chunk || '');
            } else if (evento === 'final') {
                finalRecibido = parsed;
                gestor.finalizar();
            } else if (evento === 'error') {
                throw new Error(parsed?.mensaje || 'Error durante la verificación.');
            }
        }
    }

    return finalRecibido;
}

function mostrarFase(fase) {
    const fEntrada = $('#fase-entrada');
    const fProcesando = $('#fase-procesando');
    if (fEntrada) fEntrada.hidden = fase !== 'entrada';
    if (fProcesando) {
        fProcesando.hidden = fase !== 'procesando';
        if (fase === 'procesando') fProcesando.focus();
    }
}

export function iniciar() {
    const formulario = $('#form-verificar');
    const alerta = $('#verificar-alerta');
    if (!formulario) return;

    if (new URLSearchParams(window.location.search).get('bienvenida')) {
        avisar('¡Cuenta creada! Ya puede verificar su primera noticia.', 'exito');
    }

    iniciarPestanas();
    iniciarArchivo();

    $('#btn-limpiar')?.addEventListener('click', () => {
        formulario.reset();
        const archivoNombre = $('#archivo-nombre');
        if (archivoNombre) archivoNombre.hidden = true;
        mostrarErrores(formulario, null);
        if (alerta) alerta.hidden = true;
    });

    formulario.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (alerta) alerta.hidden = true;
        mostrarErrores(formulario, null);

        const { cuerpo, error } = construirPeticion(formulario);
        if (error) {
            const [campo, mensaje] = error;
            mostrarErrores(formulario, { errores: { [campo]: [mensaje] }, campo: () => mensaje });
            formulario.querySelector(`[name="${campo}"]`)?.focus();
            return;
        }

        mostrarFase('procesando');
        const gestor = crearGestorPensamiento();

        try {
            const respuesta = await procesarConStreaming(cuerpo, gestor);
            const id = respuesta?.contenido?.id_contenido;
            setTimeout(() => {
                window.location.assign(id ? `/verificar/${encodeURIComponent(id)}` : '/historial');
            }, 800);
        } catch (streamErr) {
            gestor.agregarLog('AVISO', `Streaming interrumpido (${streamErr.message}). Conmutando a modo de contingencia síncrono...`, 'text-amber-400');
            try {
                const respuesta = await api('/verificacion', { method: 'POST', body: cuerpo });
                gestor.finalizar('Verificación completada mediante canal de contingencia.');
                const id = respuesta?.contenido?.id_contenido;
                setTimeout(() => {
                    window.location.assign(id ? `/verificar/${encodeURIComponent(id)}` : '/historial');
                }, 800);
            } catch (err) {
                gestor.detenerTimer();
                mostrarFase('entrada');
                if (!mostrarErrores(formulario, err)) {
                    if (alerta) {
                        alerta.textContent = err.message || streamErr.message;
                        alerta.hidden = false;
                        alerta.focus();
                    }
                }
            }
        }
    });
}
