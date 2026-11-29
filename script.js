// ==========================================================
// 1. CONFIGURACIÓN GENERAL DE ESCENA, CROMATISMO E INTERACCIÓN
// ==========================================================
// Escala espacial: 1 unidad = 1 cm.
// Elevación máxima de las bandas: 5.0 unidades (~5 cm).

const SCENE_CONFIG = {
    surface: {
        width: 40,
        depth: 30,
        columns: 4,
        rows: 3,
        tabExtension: 2.6,
        gridColor: 0x4a4a4a,
        gridLineWidth: 0.12,
        baseColor: 0x15161a,
        baseOpacity: 0.85,
        recuadroOuterSize: 6.2,
        recuadroInnerSize: 4.5,
        recuadroDepth: -0.18,
        recuadroDarkColor: 0x0b0d0f,
        recuadroMidColor: 0x202320,
        infinitePlane: {
            expansionMultiplier: 2.15,
            majorGridStep: 10.0,
            minorGridSubdivisions: 4,
            surfaceColor: 0x151715,
            valparaisoSurfaceColor: 0x171515,
            majorLineColor: 0x565d68,
            minorLineColor: 0x33373e,
            axisLineColor: 0x68707e,
            coreOpacity: 0.96,
            majorLineOpacity: 0.36,
            minorLineOpacity: 0.17,
            fadeStartFactor: 0.66,
            surfaceFadeEndFactor: 1.30,
            fadeEndFactor: 1.50
        }
    },
    background: {
        modelBaseColors: {
            "buenos-aires": "#212420",
            "valparaiso": "#242020"
        },
        pixelCellSizePx: 10.0,
        bandWidthRatio: 1.0 / 12.0, // ~1/12 del ancho de la pantalla
        colorTransitionSpeed: 2.4,
        ambientContrast: 0.14,
        bandLightBoost: 0.42,
        bandDarkDrop: 0.28
    },
    camera: {
        fov: 42,
        near: 0.1,
        far: 500,
        initialRadius: 66,
        minRadius: 22,
        maxRadius: 115,
        initialPolarAngle: 0.86, // Ángulo picado general
        initialAzimuthAngle: 0.50,
        minPolarAngle: 0.28,
        maxPolarAngle: 1.36,
        focusPolarAngle: 1.12,   // Perspectiva tipo isométrica para apreciar la montaña elevada y sus capas secundarias
        focusBaseRadius: 27.0,
        focusLengthRadiusFactor: 0.34,
        focusElevationRadiusFactor: 0.36,
        focusMinRadius: 34.0,
        focusMaxRadius: 48.0,
        pivotDampingFactor: 7.5,
        autoRotateSpeed: 0.095,
        pauseDecelSpeed: 6.0,
        resumeAccelSpeed: 2.2,
        dragSensitivity: 0.0065,
        dampingFactor: 10.0,
        transitionAscentDuration: 1.05,
        transitionDescentDuration: 1.15
    },
    bandDefaults: {
        width: 2.1,
        thickness: 0.24,
        minPrincipalHeight: 0.20,
        maxPrincipalHeight: 1.06,
        maxElevation: 12.0,
        minHoverElevation: 8.4,
        maxHoverElevation: 15.6,
        mountainCrestVolumeBoost: 0.30,
        maxSecondaryBands: 9,
        secondaryThicknessMax: 0.20,
        secondaryThicknessMin: 0.13,
        secondarySlotFillRatio: 0.35,
        secondaryTopMarginRatio: 0.085,
        secondaryBottomMarginRatio: 0.070,
        secondaryWidthRatio: 0.90,
        secondaryFloorClearance: 0.16,
        animationSpeed: 6.2,
        returnDuration: 1.05,
        maxLateralOffset: 1.4,
        lateralSensitivity: 0.42,
        lengthSegments: 96,
        hitboxSegments: 36,
        hitboxWidthRatio: 0.90,
        hoverExitGraceDuration: 0.11,
        filterTransitionSpeed: 3.4,
        silhouetteColor: 0x252830,
        selectionGlow: {
            hoveredSelectedRelief: 0.11,
            idleSelectedRelief: 0.04,
            hslLightnessBase: 0.015,
            hslLightnessPulse: 0.038,
            hslSaturationBoost: 0.025,
            auraBase: 0.13,
            auraPulse: 0.11,
            materialEmissiveScale: 0.34,
            clickFlashMaxOpacity: 0.56
        },
        waveAnimation: {
            enabled: true,
            minDisplacementFloorOffset: 0.0,
            maxGlobalAmplitudeLimit: 0.72,
            hoverWaveRetention: 0.38,
            categories: {
                // Verde: oleaje suave, tranquilo y de baja intensidad
                green: {
                    motionStyle: "wave",
                    minAmplitude: 0.045,
                    maxAmplitude: 0.118,
                    minSpeed: 1.35,
                    maxSpeed: 1.98,
                    waveNumber: 1.45,
                    sharpness: 0.14,
                    countExponent: 0.82
                },
                // Amarillo: oleaje moderado y ligeramente más lento que el rojo
                yellow: {
                    motionStyle: "wave",
                    minAmplitude: 0.165,
                    maxAmplitude: 0.355,
                    minSpeed: 2.25,
                    maxSpeed: 3.28,
                    waveNumber: 1.95,
                    sharpness: 0.34,
                    countExponent: 0.86
                },
                // Rojo: recupera su movimiento ondulatorio original, más intenso, amplio y dinámico
                red: {
                    motionStyle: "wave",
                    minAmplitude: 0.315,
                    maxAmplitude: 0.675,
                    minSpeed: 3.55,
                    maxSpeed: 5.35,
                    waveNumber: 2.40,
                    sharpness: 0.58,
                    countExponent: 0.88
                }
            },
            // 3.3 y 3.4. Parámetros independientes de micro-oscilación horizontal para bandas rojas
            redHorizontalMicroOscillation: {
                enabled: true,
                minAmplitude: 0.022,
                maxAmplitude: 0.115,
                minFrequency: 4.85,
                maxFrequency: 7.45,
                spatialWaveNumber: 2.15,
                secondaryFreqRatio: 1.618,
                secondaryAmpRatio: 0.35,
                hoverRetention: 0.45,
                countExponent: 0.88
            },
            // 3.5, 3.6 y 3.7. Configuración de la estela doble translúcida vinculada al movimiento real de bandas rojas
            // (Velocidad reducida para un seguimiento más controlado, fluido y sutil — Sección 1)
            redDualTrails: {
                enabled: true,
                trail1: {
                    timeDelay: 0.19,
                    phaseSpeedScale: 0.56,
                    trajectoryGain: 0.72,
                    minVerticalLift: 0.08,
                    maxVerticalLift: 0.19,
                    lateralSpread: 0.055,
                    widthScale: 1.03,
                    thicknessScale: 0.86,
                    lightnessOffset: 0.11,
                    saturationOffset: -0.04,
                    minOpacity: 0.15,
                    maxOpacity: 0.26,
                    lerpRate: 5.2,
                    vertexFollowRate: 4.6
                },
                trail2: {
                    timeDelay: 0.40,
                    phaseSpeedScale: 0.42,
                    trajectoryGain: 1.15,
                    minVerticalLift: 0.16,
                    maxVerticalLift: 0.34,
                    lateralSpread: -0.095,
                    widthScale: 1.06,
                    thicknessScale: 0.74,
                    lightnessOffset: 0.19,
                    saturationOffset: -0.08,
                    minOpacity: 0.075,
                    maxOpacity: 0.14,
                    lerpRate: 2.9,
                    vertexFollowRate: 2.6
                }
            }
        }
    },
    chromatic: {
        minNormalizedIntensity: 0.44,
        maxNormalizedIntensity: 1.00,
        singleColorScaleMax: 9,
        baseHex: {
            green: "#2ee56d",
            yellow: "#f0bf2d",
            red: "#e84331"
        },
        categories: {
            green: {
                hue: 144 / 360,
                minSat: 0.66,
                maxSat: 0.84,
                minLight: 0.42,
                maxLight: 0.51
            },
            yellow: {
                hue: 43 / 360,
                minSat: 0.76,
                maxSat: 0.92,
                minLight: 0.47,
                maxLight: 0.55
            },
            red: {
                hue: 7 / 360,
                minSat: 0.72,
                maxSat: 0.88,
                minLight: 0.45,
                maxLight: 0.55
            }
        }
    },
    bandLabelDefaults: {
        initialHeight: 0.44,
        hoverHeight: 1.30,
        separation: 0.22,
        textSize: 1.16,
        hoverScale: 1.22,
        orientationInDuration: 0.22,
        orientationOutDuration: 0.82,
        maxBloomIntensity: 0.40,
        disabledTextColor: 0x5c6270
    }
};

// ==========================================================
// 2. DATOS DEL MODELO 1: BARRIO DE SAN NICOLÁS (BUENOS AIRES)
// ==========================================================

const BUENOS_AIRES_RAW_RECORDS = [
    // 4 Bandas Horizontales
    { id: "banda-uruguay",    type: "horizontal", name: "Uruguay",    green: 6,  yellow: 4,  red: 1, rowIndex: 0 },
    { id: "banda-talcahuano", type: "horizontal", name: "Talcahuano", green: 17, yellow: 4,  red: 2, rowIndex: 1 },
    { id: "banda-libertad",   type: "horizontal", name: "Libertad",   green: 18, yellow: 5,  red: 0, rowIndex: 2 },
    { id: "banda-cerrito",    type: "horizontal", name: "Cerrito",    green: 8,  yellow: 10, red: 3, rowIndex: 3 },

    // 3 Intertramos Horizontales
    { id: "intertramo-h-uruguay-talcahuano",  type: "intertramo_horizontal", name: "Entre Uruguay y Talcahuano",  green: 1, yellow: 1, red: 0, betweenRows: [0, 1] },
    { id: "intertramo-h-talcahuano-libertad", type: "intertramo_horizontal", name: "Entre Talcahuano y Libertad", green: 0, yellow: 1, red: 0, betweenRows: [1, 2] },
    { id: "intertramo-h-libertad-cerrito",    type: "intertramo_horizontal", name: "Entre Libertad y Cerrito",    green: 1, yellow: 1, red: 0, betweenRows: [2, 3] },

    // 5 Bandas Verticales
    { id: "banda-av-corrientes", type: "vertical", name: "Av. Corrientes", green: 5, yellow: 4, red: 3, colIndex: 0 },
    { id: "banda-lavalle",       type: "vertical", name: "Lavalle",        green: 3, yellow: 5, red: 2, colIndex: 1 },
    { id: "banda-tucuman",       type: "vertical", name: "Tucumán",        green: 8, yellow: 1, red: 0, colIndex: 2 },
    { id: "banda-viamonte",      type: "vertical", name: "Viamonte",       green: 4, yellow: 3, red: 0, colIndex: 3 },
    { id: "banda-av-cordoba",    type: "vertical", name: "Av. Córdoba",    green: 5, yellow: 3, red: 3, colIndex: 4 },

    // 3 Intertramos Verticales
    { id: "intertramo-v-corrientes-lavalle", type: "intertramo_vertical", name: "Entre Av. Corrientes y Lavalle", green: 0, yellow: 2, red: 2, betweenCols: [0, 1] },
    { id: "intertramo-v-lavalle-tucuman",    type: "intertramo_vertical", name: "Entre Lavalle y Tucumán",       green: 2, yellow: 0, red: 0, betweenCols: [1, 2] },
    { id: "intertramo-v-tucuman-viamonte",   type: "intertramo_vertical", name: "Entre Tucumán y Viamonte",      green: 1, yellow: 0, red: 0, betweenCols: [2, 3] },

    // 1 Referencia Vertical
    { id: "referencia-v-costado-cordoba", type: "referencia_vertical", name: "Al costado derecho de Av. Córdoba", green: 2, yellow: 0, red: 0, referenceCol: 4 }
];

const BUENOS_AIRES_VALIDATION = { green: 81, yellow: 44, red: 16, total: 141 };

const BUENOS_AIRES_STREET_DETAILS = {
    "banda-av-corrientes": {
        id: "banda-av-corrientes",
        name: "Av. Corrientes",
        difficultyStats: { mayorDificultad: 9, menorDificultad: 1, mediaDificultad: 2.11 },
        urbanAspects: {
            estadoCallesVeredas: { si: 0, no: 10 },
            crucesOrientacion: { si: 2, no: 8 },
            ruido: { si: 1, no: 9 },
            iluminacion: { si: 1, no: 9 },
            espaciosDescanso: { si: 0, no: 10 }
        },
        comentariosNegativos: [
            "No vengo seguido, vine por salud, Buenos Aires está bien adaptado, pero la empatía de los autos 0. Tengo que ir asistido.",
            "A la noche inseguridad, apagan las luces y se vuelve un nido de drogadictos.",
            "Yo crecí acá, te producen adrenalina los cambios, hay más tránsito de autos que antes.",
            "No me gustan los espacios con mucha gente.",
            "Cruzar no es seguro, los autos no paran."
        ],
        comentariosPositivos: [
            "Tengo momentos muy lindos, muchos recuerdos.",
            "Siempre venía aquí con mi familia de pequeño.",
            "Es lindo pasar aquí, está todo pastizado, está el Teatro Colón y las plazas.",
            "Es mi casa.",
            "Yo conozco aquí de chiquita, yo jugaba acá, ahora vivo, hago taichí y salgo a caminar, es re lindo.",
            "Hay mucha gente, hay policías, la gente se ve amable, es lindo."
        ],
        otrosAspectos: [
            { texto: "Tránsito de autos muy ordenado", contexto: "Mayor" },
            { texto: "Muy seguro", contexto: "Mayor" },
            { texto: "Buenas veredas, luz, bancas y vegetación", contexto: "Mayor" },
            { texto: "Tráfico vehicular", contexto: "Mayor" },
            { texto: "Seguridad", contexto: "Mayor" },
            { texto: "Cambio del sentido de las calles", contexto: "Mayor" },
            { texto: "Los perros sin bozal", contexto: "Mayor" },
            { texto: "Poca seguridad de noche", contexto: "Mayor" },
            { texto: "Tráfico vehicular", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Alegría y melancolía", contexto: "Mayor" },
            { texto: "Nostalgia", contexto: "Mayor" },
            { texto: "Seguridad", contexto: "Mayor" },
            { texto: "Falta empatía", contexto: "Mayor" },
            { texto: "Adrenalina", contexto: "Mayor" },
            { texto: "Naturalidad", contexto: "Mayor" },
            { texto: "Amor", contexto: "Mayor" },
            { texto: "Seguridad", contexto: "Menor" }
        ]
    },
    "banda-cerrito": {
        id: "banda-cerrito",
        name: "Cerrito",
        difficultyStats: { mayorDificultad: 5, menorDificultad: 5, mediaDificultad: 2.60 },
        urbanAspects: {
            estadoCallesVeredas: { si: 0, no: 10 },
            crucesOrientacion: { si: 3, no: 7 },
            ruido: { si: 0, no: 10 },
            iluminacion: { si: 0, no: 10 },
            espaciosDescanso: { si: 0, no: 10 }
        },
        comentariosNegativos: [
            "A la noche es más inseguro, he visto arrebatos a los turistas. Lamentablemente hay muchas personas en situación de calle.",
            "No vengo seguido, vine por salud, Buenos Aires está bien adaptado, pero la empatía de los autos 0. Tengo que ir asistido.",
            "Yo crecí acá, te producen adrenalina los cambios, hay más tránsito de autos que antes.",
            "Cruzar no es seguro, los autos no paran.",
            "Depende de la hora, de noche es muy oscuro, de día está bien."
        ],
        comentariosPositivos: [
            "Tengo momentos muy lindos, muchos recuerdos.",
            "Me gusta venir los días soleados los findes.",
            "Me encanta venir y tirarme al pasto con sol.",
            "Es mi casa.",
            "Es muy seguro. Vivo en Tucumán.",
            "Hay mucha gente, hay policías, la gente se ve amable, es lindo.",
            "Cerrito la calle es más abierta. Aquí es como un pulmón verde, a veces vengo 1 vez por semana.",
            "Cerrito parece una calle ancha."
        ],
        otrosAspectos: [
            { texto: "Tránsito de autos muy ordenado", contexto: "Mayor" },
            { texto: "Poca seguridad de noche, poco tráfico", contexto: "Mayor" },
            { texto: "Tráfico vehicular", contexto: "Mayor" },
            { texto: "Cambio del sentido de las calles", contexto: "Mayor" },
            { texto: "Buenas veredas, luz, bancas y vegetación", contexto: "Menor" },
            { texto: "Buena señalización y circulación", contexto: "Menor" },
            { texto: "Tráfico vehicular", contexto: "Menor" },
            { texto: "Tribunales y colegios dificultan el tránsito", contexto: "Menor" },
            { texto: "Oscuridad, falta seguridad", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Alegría y melancolía", contexto: "Mayor" },
            { texto: "Tranquilidad", contexto: "Mayor" },
            { texto: "Paz", contexto: "Mayor" },
            { texto: "Falta empatía", contexto: "Mayor" },
            { texto: "Adrenalina", contexto: "Mayor" },
            { texto: "Seguridad", contexto: "Menor" },
            { texto: "Relajo", contexto: "Menor" },
            { texto: "Curiosidad", contexto: "Menor" }
        ]
    },
    "banda-libertad": {
        id: "banda-libertad",
        name: "Libertad",
        difficultyStats: { mayorDificultad: 4, menorDificultad: 5, mediaDificultad: 1.00 },
        urbanAspects: {
            estadoCallesVeredas: { si: 0, no: 9 },
            crucesOrientacion: { si: 0, no: 9 },
            ruido: { si: 0, no: 9 },
            iluminacion: { si: 0, no: 9 },
            espaciosDescanso: { si: 0, no: 9 }
        },
        comentariosNegativos: [
            "En Libertad a veces no es tan fácil por los colegios, la gente se junta.",
            "El horario me dificulta un poco porque duermo en la plaza."
        ],
        comentariosPositivos: [
            "Me encanta. Es jubilada y practica taichí, me siento segura.",
            "Me gusta, se siente cómodo.",
            "Yo conozco aquí de chiquita, yo jugaba acá, ahora vivo, hago taichí y salgo a caminar, es re lindo.",
            "Aquí es como un pulmón verde, a veces vengo 1 vez por semana.",
            "Vivo a tres cuadras de aquí, me encanta el sector.",
            "Tengo momentos muy lindos, muchos recuerdos.",
            "Es muy seguro. Vivo en Tucumán.",
            "Yo me relajo mucho, me siento bien, hay una sombra espectacular. Vengo 2-3 veces a la semana unas 3-5 horas.",
            "Vengo a tomar aire, como 10 veces a la semana."
        ],
        otrosAspectos: [
            { texto: "Seguridad positiva", contexto: "Mayor" },
            { texto: "Lugar cómodo sin mucha gente", contexto: "Mayor" },
            { texto: "Poca seguridad de noche", contexto: "Mayor" },
            { texto: "Tribunales y colegios dificultan el tránsito", contexto: "Mayor" },
            { texto: "Tránsito de autos muy ordenado", contexto: "Menor" },
            { texto: "Buena señalización y circulación", contexto: "Menor" },
            { texto: "Destaca ruido, iluminación y descanso", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Paz", contexto: "Mayor" },
            { texto: "Comodidad", contexto: "Mayor" },
            { texto: "Amor", contexto: "Mayor" },
            { texto: "Relajo", contexto: "Mayor" },
            { texto: "Tranquilidad cerca de la plaza", contexto: "Menor" },
            { texto: "Alegría y melancolía", contexto: "Menor" },
            { texto: "Relajo", contexto: "Menor" },
            { texto: "Tranquilidad", contexto: "Menor" }
        ]
    },
    "banda-uruguay": {
        id: "banda-uruguay",
        name: "Uruguay",
        difficultyStats: { mayorDificultad: 4, menorDificultad: 1, mediaDificultad: 2.00 },
        urbanAspects: {
            estadoCallesVeredas: { si: 0, no: 5 },
            crucesOrientacion: { si: 1, no: 4 },
            ruido: { si: 0, no: 5 },
            iluminacion: { si: 0, no: 5 },
            espaciosDescanso: { si: 0, no: 5 }
        },
        comentariosNegativos: [
            "El horario me dificulta un poco porque duermo en la plaza.",
            "No me gustan los espacios con mucha gente.",
            "Cruzar no es seguro, los autos no paran."
        ],
        comentariosPositivos: [
            "Vivo a tres cuadras de aquí, me encanta el sector.",
            "Siempre que puedo, vengo.",
            "Hay mucha gente, hay policías, la gente se ve amable, es lindo.",
            "Me encanta. Es jubilada y practica taichí, me siento segura."
        ],
        otrosAspectos: [
            { texto: "Mucho tránsito de autos que no dejan cruzar", contexto: "Mayor" },
            { texto: "Los perros sin bozal", contexto: "Mayor" },
            { texto: "Tráfico vehicular", contexto: "Mayor" },
            { texto: "Seguridad positiva", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Tranquilidad cerca de la plaza", contexto: "Mayor" },
            { texto: "Tranquilidad", contexto: "Mayor" },
            { texto: "Naturalidad", contexto: "Mayor" },
            { texto: "Seguridad", contexto: "Mayor" },
            { texto: "Paz", contexto: "Menor" }
        ]
    },
    "banda-talcahuano": {
        id: "banda-talcahuano",
        name: "Talcahuano",
        difficultyStats: { mayorDificultad: 3, menorDificultad: 12, mediaDificultad: 1.33 },
        urbanAspects: {
            estadoCallesVeredas: { si: 1, no: 14 },
            crucesOrientacion: { si: 1, no: 14 },
            ruido: { si: 0, no: 15 },
            iluminacion: { si: 0, no: 15 },
            espaciosDescanso: { si: 0, no: 15 }
        },
        comentariosNegativos: [
            "Hay lugares con un amotinamiento de personas en situación de calle, es un poco peligroso.",
            "En Talcahuano están los tribunales y hay obras, está un poco complicado con tanta gente.",
            "A la noche es más inseguro, he visto arrebatos a los turistas. Lamentablemente hay muchas personas en situación de calle.",
            "En auto es difícil de transitar por la plaza.",
            "Cruzar no es seguro, los autos no paran."
        ],
        comentariosPositivos: [
            "Si no conoces y preguntas la gente te ayuda, son todos muy solidarios.",
            "Aquí es como un pulmón verde, a veces vengo 1 vez por semana.",
            "Me encanta.",
            "Vivo a 25 cuadras de aquí y tengo una librería.",
            "Me gusta, se siente cómodo.",
            "Tengo momentos muy lindos, muchos recuerdos.",
            "Me gusta venir los días soleados los findes.",
            "Siempre venía aquí con mi familia de pequeño.",
            "Siempre que puedo, vengo.",
            "Vivo aquí hace años. En general es muy tranquilo.",
            "Yo me relajo mucho, me siento bien, hay una sombra espectacular. Vengo 2-3 veces a la semana unas 3-5 horas.",
            "Vengo a tomar aire, como 10 veces a la semana.",
            "Hay mucha gente, hay policías, la gente se ve amable, es lindo."
        ],
        otrosAspectos: [
            { texto: "Con manifestaciones todo es inseguro", contexto: "Mayor" },
            { texto: "Tribunales y colegios dificultan el tránsito", contexto: "Mayor" },
            { texto: "Mucha gente", contexto: "Menor" },
            { texto: "Lugar cómodo sin mucha gente", contexto: "Menor" },
            { texto: "Tránsito de autos muy ordenado", contexto: "Menor" },
            { texto: "Poca seguridad de noche, poco tráfico", contexto: "Menor" },
            { texto: "Mucho tránsito que no deja cruzar", contexto: "Menor" },
            { texto: "Tráfico vehicular", contexto: "Menor" },
            { texto: "Destaca ruido, iluminación y descanso", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Familiaridad", contexto: "Mayor" },
            { texto: "Tranquilidad", contexto: "Mayor" },
            { texto: "Relajo", contexto: "Mayor" },
            { texto: "Alegría", contexto: "Menor" },
            { texto: "Emoción, tranquilidad y felicidad", contexto: "Menor" },
            { texto: "Comodidad", contexto: "Menor" },
            { texto: "Alegría y melancolía", contexto: "Menor" },
            { texto: "Nostalgia", contexto: "Menor" },
            { texto: "Gusto", contexto: "Menor" },
            { texto: "Familiaridad", contexto: "Menor" },
            { texto: "Relajo", contexto: "Menor" },
            { texto: "Seguridad", contexto: "Menor" }
        ]
    },
    "banda-av-cordoba": {
        id: "banda-av-cordoba",
        name: "Av. Córdoba",
        difficultyStats: { mayorDificultad: 3, menorDificultad: 2, mediaDificultad: 2.33 },
        urbanAspects: {
            estadoCallesVeredas: { si: 0, no: 5 },
            crucesOrientacion: { si: 1, no: 4 },
            ruido: { si: 0, no: 5 },
            iluminacion: { si: 0, no: 5 },
            espaciosDescanso: { si: 0, no: 5 }
        },
        comentariosNegativos: [
            "El horario me dificulta un poco porque duermo en la plaza.",
            "Córdoba no me gusta por una cuestión de estética. Depende de la hora, de noche es muy oscuro, de día está bien.",
            "No me gustan los espacios con mucha gente."
        ],
        comentariosPositivos: [
            "Vivo a tres cuadras de aquí, me encanta el sector.",
            "Es juez, le gusta Av. Córdoba. Volvió 4 veces a seguir conversando.",
            "Me encanta venir y tirarme al pasto con sol."
        ],
        otrosAspectos: [
            { texto: "Oscuridad, falta seguridad", contexto: "Mayor" },
            { texto: "Los perros sin bozal", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Tranquilidad cerca de la plaza", contexto: "Mayor" },
            { texto: "Gusto", contexto: "Mayor" },
            { texto: "Curiosidad", contexto: "Mayor" },
            { texto: "Paz", contexto: "Menor" },
            { texto: "Naturalidad", contexto: "Menor" }
        ]
    },
    "banda-lavalle": {
        id: "banda-lavalle",
        name: "Lavalle",
        difficultyStats: { mayorDificultad: 3, menorDificultad: 5, mediaDificultad: 1.00 },
        urbanAspects: {
            estadoCallesVeredas: { si: 1, no: 7 },
            crucesOrientacion: { si: 0, no: 8 },
            ruido: { si: 0, no: 8 },
            iluminacion: { si: 0, no: 8 },
            espaciosDescanso: { si: 0, no: 8 }
        },
        comentariosNegativos: [
            "En auto es difícil de transitar por la plaza.",
            "En Lavalle los abogados se juntan en la calle, es complicado.",
            "De noche post 7 se pone peligroso, hay algunas personas en situación de calle."
        ],
        comentariosPositivos: [
            "Vivo aquí hace años. En general es muy tranquilo.",
            "Yo conozco aquí de chiquita, yo jugaba acá, ahora vivo, hago taichí y salgo a caminar, es re lindo.",
            "Aquí es como un pulmón verde, a veces vengo 1 vez por semana.",
            "Está todo bien cuidado. Tomo el Obelisco como punto de referencia cada vez que vengo.",
            "Siento que aquí puedo respirar.",
            "Es lindo, está fresco."
        ],
        otrosAspectos: [
            { texto: "Tráfico vehicular", contexto: "Mayor" },
            { texto: "Poca seguridad de noche", contexto: "Mayor" },
            { texto: "Tribunales y colegios dificultan el tránsito", contexto: "Mayor" },
            { texto: "Buen estado de veredas, poco ruido y buena señalización", contexto: "Menor" },
            { texto: "Seguridad", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Familiaridad", contexto: "Mayor" },
            { texto: "Amor", contexto: "Mayor" },
            { texto: "Relajo", contexto: "Mayor" },
            { texto: "Tranquilidad", contexto: "Menor" },
            { texto: "Alivio", contexto: "Menor" },
            { texto: "Frescura, alivio, contento", contexto: "Menor" },
            { texto: "Algo inseguro", contexto: "Menor" },
            { texto: "Satisfacción", contexto: "Menor" }
        ]
    },
    "banda-tucuman": {
        id: "banda-tucuman",
        name: "Tucumán",
        difficultyStats: { mayorDificultad: 0, menorDificultad: 11, mediaDificultad: null },
        urbanAspects: {
            estadoCallesVeredas: { si: 1, no: 10 },
            crucesOrientacion: { si: 0, no: 11 },
            ruido: { si: 1, no: 10 },
            iluminacion: { si: 1, no: 10 },
            espaciosDescanso: { si: 0, no: 11 }
        },
        comentariosNegativos: [
            "A la noche inseguridad, apagan las luces y se vuelve un nido de drogadictos."
        ],
        comentariosPositivos: [
            "Tengo momentos muy lindos, muchos recuerdos.",
            "Está todo bien cuidado. Tomo el Obelisco como punto de referencia cada vez que vengo.",
            "Me emociona ver lo lindo que está.",
            "Siento que aquí puedo respirar.",
            "Me gusta lo que he visto hasta ahora.",
            "Es lindo pasar aquí, está todo pastizado, está el Teatro Colón y las plazas.",
            "Es muy seguro. Vivo en Tucumán.",
            "Yo me relajo mucho, me siento bien, hay una sombra espectacular. Vengo 2-3 veces a la semana unas 3-5 horas.",
            "Vengo a tomar aire, como 10 veces a la semana.",
            "Aquí es como un pulmón verde, a veces vengo 1 vez por semana."
        ],
        otrosAspectos: [
            { texto: "Tránsito de autos muy ordenado", contexto: "Menor" },
            { texto: "Buen estado de veredas, poco ruido y buena señalización", contexto: "Menor" },
            { texto: "Seguridad", contexto: "Menor" },
            { texto: "Muy seguro", contexto: "Menor" },
            { texto: "Buena señalización y circulación", contexto: "Menor" },
            { texto: "Destaca ruido, iluminación y descanso", contexto: "Menor" },
            { texto: "Tribunales y colegios dificultan el tránsito", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Alegría y melancolía", contexto: "Menor" },
            { texto: "Tranquilidad", contexto: "Menor" },
            { texto: "Emoción", contexto: "Menor" },
            { texto: "Alivio", contexto: "Menor" },
            { texto: "Paz y tranquilidad", contexto: "Menor" },
            { texto: "Seguridad", contexto: "Menor" },
            { texto: "Nostalgia", contexto: "Menor" },
            { texto: "Relajo", contexto: "Menor" }
        ]
    },
    "banda-viamonte": {
        id: "banda-viamonte",
        name: "Viamonte",
        difficultyStats: { mayorDificultad: 0, menorDificultad: 10, mediaDificultad: null },
        urbanAspects: {
            estadoCallesVeredas: { si: 2, no: 8 },
            crucesOrientacion: { si: 1, no: 9 },
            ruido: { si: 1, no: 9 },
            iluminacion: { si: 1, no: 9 },
            espaciosDescanso: { si: 0, no: 10 }
        },
        comentariosNegativos: [
            "Cuando hay tribunales se me hace complicado transitar.",
            "A la noche inseguridad, apagan las luces y se vuelve un nido de drogadictos.",
            "Los autos no respetan, si quieren te pasan por encima."
        ],
        comentariosPositivos: [
            "Tengo momentos muy lindos, muchos recuerdos.",
            "Siento que aquí puedo respirar.",
            "He vivido aquí toda mi vida, de muy chico mis papás trabajaban en el sector.",
            "Yo me relajo mucho, me siento bien, hay una sombra espectacular. Vengo 2-3 veces a la semana unas 3-5 horas.",
            "Vengo a tomar aire, como 10 veces a la semana.",
            "Es lindo, me gustan las plantas.",
            "Aquí es como un pulmón verde, a veces vengo 1 vez por semana."
        ],
        otrosAspectos: [
            { texto: "Tránsito de autos muy ordenado", contexto: "Menor" },
            { texto: "Seguridad", contexto: "Menor" },
            { texto: "Le gustan las calles amplias", contexto: "Menor" },
            { texto: "Manifestaciones", contexto: "Menor" },
            { texto: "Destaca ruido, iluminación y descanso", contexto: "Menor" },
            { texto: "Tráfico vehicular", contexto: "Menor" },
            { texto: "Tribunales y colegios dificultan el tránsito", contexto: "Menor" }
        ],
        emociones: [
            { texto: "Alegría y melancolía", contexto: "Menor" },
            { texto: "Alivio", contexto: "Menor" },
            { texto: "Tranquilidad", contexto: "Menor" },
            { texto: "Entretención", contexto: "Menor" },
            { texto: "Inseguridad", contexto: "Menor" },
            { texto: "Nostalgia", contexto: "Menor" },
            { texto: "Relajo", contexto: "Menor" }
        ]
    }
};

// ==========================================================
// 3. DATOS DEL MODELO 2: BARRIO PUERTO (VALPARAÍSO)
// ==========================================================
// 22 registros oficiales proporcionados en la tabla adjunta (Total: 53V, 46A, 66R = 165).

const VALPARAISO_RAW_RECORDS = [
    // Bandas Horizontales (4 ejes horizontales; el eje superior se divide en los 3 tramos de la tabla y el mapa: Prat, Sotomayor, Serrano)
    {
        id: "valpo-banda-prat-sotomayor",
        type: "horizontal",
        name: "Prat",
        labelText: "Prat",
        green: 6,
        yellow: 4,
        red: 0,
        customGeom: { x: -19.95, z: -15.0, length: 7.3, width: 2.1, labelOffsetX: -1.1 }
    },
    {
        id: "valpo-banda-prat-sotomayor-serrano",
        type: "horizontal",
        name: "Prat",
        labelText: "Sotomayor",
        green: 3,
        yellow: 0,
        red: 0,
        customGeom: { x: -12.4, z: -15.0, length: 9.8, width: 2.1, labelOffsetX: 0.0 }
    },
    {
        id: "valpo-banda-serrano",
        type: "horizontal",
        name: "Serrano",
        labelText: "Serrano",
        green: 9,
        yellow: 5,
        red: 0,
        customGeom: { x: 8.05, z: -15.0, length: 31.1, width: 2.1, labelOffsetX: -9.5 }
    },
    {
        id: "valpo-banda-cochrane",
        type: "horizontal",
        name: "Cochrane",
        labelText: "Cochrane",
        green: 1,
        yellow: 7,
        red: 20,
        customGeom: { x: 0.0, z: -5.0, length: 47.2, width: 2.1, labelOffsetX: -1.5 }
    },
    {
        id: "valpo-banda-blanco",
        type: "horizontal",
        name: "Blanco",
        labelText: "Blanco",
        green: 1,
        yellow: 7,
        red: 15,
        customGeom: { x: 0.0, z: 5.0, length: 47.2, width: 2.1, labelOffsetX: -2.2 }
    },
    {
        id: "valpo-banda-errazuriz",
        type: "horizontal",
        name: "Errázuriz",
        labelText: "Errázuriz",
        green: 11,
        yellow: 8,
        red: 2,
        customGeom: { x: 0.0, z: 15.0, length: 47.2, width: 2.1, labelOffsetX: -1.5 }
    },

    // Bandas Verticales (6 calles/pasajes verticales + referencia Echaurren / San Martín en el borde derecho)
    {
        id: "valpo-banda-sotomayor-1",
        type: "vertical",
        name: "Sotomayor 1",
        labelText: "Sotomayor",
        green: 2,
        yellow: 2,
        red: 1,
        customGeom: { x: -17.3, z: -1.0, length: 34.4, width: 2.1, labelOffsetZ: 1.0 }
    },
    {
        id: "valpo-banda-sotomayor-2",
        type: "vertical",
        name: "Sotomayor 2",
        labelText: "Sotomayor",
        green: 4,
        yellow: 3,
        red: 1,
        customGeom: { x: -7.5, z: -1.0, length: 34.4, width: 2.1, labelOffsetZ: 1.0 }
    },
    {
        id: "valpo-banda-almte-munoz",
        type: "vertical",
        name: "Almirante Muñoz",
        labelText: "Almte. Muñoz",
        green: 0,
        yellow: 0,
        red: 2,
        customGeom: { x: 1.8, z: 0.0, length: 30.0, width: 1.35, labelOffsetZ: 5.0, textSizeScale: 0.78 }
    },
    {
        id: "valpo-banda-almte-goni",
        type: "vertical",
        name: "Almirante Goñi",
        labelText: "Almte. Goñi",
        green: 0,
        yellow: 1,
        red: 3,
        customGeom: { x: 7.2, z: 0.0, length: 30.0, width: 1.95, labelOffsetZ: 0.0, textSizeScale: 0.86 }
    },
    {
        id: "valpo-banda-almte-perez",
        type: "vertical",
        name: "Almirante Pérez",
        labelText: "Almte. Pérez",
        green: 0,
        yellow: 2,
        red: 1,
        // En el mapa de referencia, Almte. Pérez va desde Serrano (z=-15) hasta Blanco (z=+5)
        customGeom: { x: 12.1, z: -5.0, length: 20.0, width: 1.35, labelOffsetZ: 0.0, textSizeScale: 0.78 }
    },
    {
        id: "valpo-banda-clave",
        type: "vertical",
        name: "Clave",
        labelText: "Clave",
        green: 0,
        yellow: 4,
        red: 6,
        customGeom: { x: 17.0, z: 0.0, length: 30.0, width: 2.1, labelOffsetZ: 0.0 }
    },
    {
        id: "valpo-referencia-echaurren",
        type: "vertical",
        name: "Echaurren",
        labelText: "San Martín",
        green: 0,
        yellow: 1,
        red: 5,
        customGeom: { x: 22.5, z: 0.0, length: 30.0, width: 1.85, labelOffsetZ: 0.0 }
    },

    // Registros de Intertramos y tramo sin calle indicada (almacenados en el motor de datos)
    { id: "valpo-intertramo-v-sotomayor-goni",  type: "intertramo_vertical",   name: "Entre Sotomayor y Almirante Goñi",    green: 1, yellow: 0, red: 0 },
    { id: "valpo-intertramo-h-cochrane-blanco", type: "intertramo_horizontal", name: "Entre Cochrane y Blanco",             green: 0, yellow: 0, red: 6 },
    { id: "valpo-intertramo-v-sotomayor-1-2",   type: "intertramo_vertical",   name: "Entre Sotomayor 1 y 2",               green: 4, yellow: 0, red: 1 },
    { id: "valpo-intertramo-v-izq-sotomayor-1", type: "intertramo_vertical",   name: "A la izquierda de Sotomayor 1",       green: 1, yellow: 0, red: 1 },
    { id: "valpo-intertramo-h-sotomayor-coch",  type: "intertramo_horizontal", name: "Entre Sotomayor y Cochrane",          green: 1, yellow: 0, red: 0 },
    { id: "valpo-intertramo-v-soto2-munoz",     type: "intertramo_vertical",   name: "Entre Sotomayor 2 y Almirante Muñoz", green: 3, yellow: 0, red: 2 },
    { id: "valpo-horizontal-sin-identificar",   type: "horizontal_aux",        name: "Sin calle indicada (T12)",            green: 2, yellow: 1, red: 0 },
    { id: "valpo-intertramo-h-serrano-coch",    type: "intertramo_horizontal", name: "Entre Serrano y Cochrane",            green: 2, yellow: 0, red: 0 },
    { id: "valpo-intertramo-h-blanco-errazuriz",type: "intertramo_horizontal", name: "Entre Blanco y Errázuriz",            green: 2, yellow: 1, red: 0 }
];

const VALPARAISO_VALIDATION = { green: 53, yellow: 46, red: 66, total: 165 };

// ==========================================================
// 3.2. ENCUESTAS Y TESTIMONIOS DE BARRIO PUERTO, VALPARAÍSO (56 REGISTROS)
// ==========================================================
// Cada fila conserva íntegramente la respuesta individual original sin inventar ni completar celdas vacías.
// Equivalencias de bandas en el modelo 3D:
// - "cochrane"  -> ["valpo-banda-cochrane"]
// - "blanco"    -> ["valpo-banda-blanco"]
// - "errazuriz" -> ["valpo-banda-errazuriz"]
// - "serrano"   -> ["valpo-banda-serrano"]
// - "prat"      -> ["valpo-banda-prat-sotomayor"]
// - "sotomayor" -> ["valpo-banda-sotomayor-1", "valpo-banda-sotomayor-2", "valpo-banda-prat-sotomayor-serrano"]
// - "clave"     -> ["valpo-banda-clave"]
// - "goni"      -> ["valpo-banda-almte-goni"]
// - "munoz"     -> ["valpo-banda-almte-munoz"]
// - "perez"     -> ["valpo-banda-almte-perez"]
// - "echaurren" -> ["valpo-referencia-echaurren"]

const VALPO_BAND_GROUPS = {
    cochrane:  ["valpo-banda-cochrane"],
    blanco:    ["valpo-banda-blanco"],
    errazuriz: ["valpo-banda-errazuriz"],
    serrano:   ["valpo-banda-serrano"],
    prat:      ["valpo-banda-prat-sotomayor"],
    sotomayor: ["valpo-banda-sotomayor-1", "valpo-banda-sotomayor-2", "valpo-banda-prat-sotomayor-serrano"],
    clave:     ["valpo-banda-clave"],
    goni:      ["valpo-banda-almte-goni"],
    munoz:     ["valpo-banda-almte-munoz"],
    perez:     ["valpo-banda-almte-perez"],
    echaurren: ["valpo-referencia-echaurren"]
};

function expandValpoKeys(keys) {
    const set = new Set();
    (keys || []).forEach((k) => {
        const mapped = VALPO_BAND_GROUPS[k];
        if (mapped) {
            mapped.forEach((id) => set.add(id));
        }
    });
    return Array.from(set);
}

const VALPARAISO_SURVEY_RESPONSES = [
    {
        id: 1, dificultad: 5,
        mayorRaw: "Cochrane", menorRaw: "Serrano,Prat",
        mayorKeys: ["cochrane"], menorKeys: ["serrano", "prat"],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Comodidad ya que vive ahí",
        comentario: "Prefiere caminar más desde Serrano a Prat incluso bajando tras pasar por Sotomayor que hacer un viaje corto por Cochrane o Blanco.",
        testimonios: [
            { texto: "Prefiere caminar más desde Serrano a Prat incluso bajando tras pasar por Sotomayor que hacer un viaje corto por Cochrane o Blanco.", tipo: "negativo", keys: ["cochrane", "blanco"] },
            { texto: "Prefiere caminar desde Serrano a Prat pasando por Sotomayor por mayor comodidad.", tipo: "positivo", keys: ["serrano", "prat", "sotomayor"] }
        ]
    },
    {
        id: 2, dificultad: 4,
        mayorRaw: "Sotomayor", menorRaw: "Almte. Muños, Blanco",
        mayorKeys: ["sotomayor"], menorKeys: ["munoz", "blanco"],
        veredas: "no", cruces: "si", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Confianza",
        comentario: "Prefiere cruces declarados que adivinar por dónde cruzar.",
        testimonios: [
            { texto: "Prefiere cruces declarados que adivinar por dónde cruzar.", tipo: "negativo", keys: ["sotomayor", "munoz", "blanco"] }
        ]
    },
    {
        id: 3, dificultad: 4,
        mayorRaw: "Cochrane", menorRaw: "Serrano, Sotomayor",
        mayorKeys: ["cochrane"], menorKeys: ["serrano", "sotomayor"],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "no", descanso: "si",
        otro: null, emociones: "Molestia",
        comentario: "Le molesta saber que las bancas para descansar están ocupadas por vendedores.",
        testimonios: [
            { texto: "Le molesta saber que las bancas para descansar están ocupadas por vendedores.", tipo: "negativo", keys: ["cochrane", "serrano", "sotomayor"] }
        ]
    },
    {
        id: 4, dificultad: 2,
        mayorRaw: "Blanco", menorRaw: "Sotomayor, Errazúriz",
        mayorKeys: ["blanco"], menorKeys: ["sotomayor", "errazuriz"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Nostalgia",
        comentario: "Vivió aquí en su juventud y le apena las condiciones en las que se encuentra Barrio Puerto.",
        testimonios: [
            { texto: "Vivió aquí en su juventud y le apena las condiciones en las que se encuentra Barrio Puerto.", tipo: "mixto", keys: ["blanco", "sotomayor", "errazuriz"] }
        ]
    },
    {
        id: 5, dificultad: 4,
        mayorRaw: "Blanco,Clave, Cochrane, Echaurren", menorRaw: "Sotomayor, Serrano",
        mayorKeys: ["blanco", "clave", "cochrane", "echaurren"], menorKeys: ["sotomayor", "serrano"],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "si",
        otro: null, emociones: "Inseguridad",
        comentario: null, testimonios: []
    },
    {
        id: 6, dificultad: 3,
        mayorRaw: "Almte. Goñi, Clave", menorRaw: "Sotomayor, Serrano, Mall",
        mayorKeys: ["goni", "clave"], menorKeys: ["sotomayor", "serrano"],
        espacios: [{ nombre: "Mall", rol: "Menor", keys: [] }],
        veredas: "si", cruces: "no", ruido: "si", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Molestia y cansancio",
        comentario: null, testimonios: []
    },
    {
        id: 7, dificultad: 4,
        mayorRaw: "Almte. Goñi, Clave, Blanco, Cochrane", menorRaw: "Sotomayor, Serrano, Errazúriz",
        mayorKeys: ["goni", "clave", "blanco", "cochrane"], menorKeys: ["sotomayor", "serrano", "errazuriz"],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "si",
        otro: null, emociones: "Cansancio",
        comentario: "Menciona pocos lugares para descansar.",
        testimonios: [
            { texto: "Menciona pocos lugares para descansar.", tipo: "negativo", keys: ["goni", "clave", "blanco", "cochrane", "sotomayor", "serrano", "errazuriz"] }
        ]
    },
    {
        id: 8, dificultad: 2,
        mayorRaw: "Cruces Sotomayor a Cochrane, Blanco y Serrano", menorRaw: "Prat, Sotomayor, Serrano",
        mayorKeys: [], menorKeys: ["prat", "sotomayor", "serrano"],
        crucesEsp: [{ nombre: "Cruces Sotomayor a Cochrane, Blanco y Serrano", rol: "Mayor", keys: ["sotomayor", "cochrane", "blanco", "serrano"] }],
        veredas: "no", cruces: "si", ruido: "no", iluminacion: "no", descanso: "no",
        otro: "Tránsito vehicular", emociones: "Inseguridad",
        comentario: "Sobre todo se siente insegura al cruzar las calles.",
        testimonios: [
            { texto: "Sobre todo se siente insegura al cruzar las calles (Cruces Sotomayor a Cochrane, Blanco y Serrano).", tipo: "negativo", keys: ["sotomayor", "cochrane", "blanco", "serrano", "prat"] }
        ]
    },
    {
        id: 9, dificultad: 3,
        mayorRaw: "Almte. Goñi, Clave, Blanco, Cochrane", menorRaw: "Prat, Sotomayor, Serrano",
        mayorKeys: ["goni", "clave", "blanco", "cochrane"], menorKeys: ["prat", "sotomayor", "serrano"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "si", descanso: "si",
        otro: "Seguridad", emociones: "Inseguridad",
        comentario: null, testimonios: []
    },
    {
        id: 10, dificultad: 1,
        mayorRaw: "Cochrane", menorRaw: "Serrano",
        mayorKeys: ["cochrane"], menorKeys: ["serrano"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Pena por su estado",
        comentario: null, testimonios: []
    },
    {
        id: 11, dificultad: 2,
        mayorRaw: "Blanco", menorRaw: "Serrano",
        mayorKeys: ["blanco"], menorKeys: ["serrano"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Pena por su estado",
        comentario: null, testimonios: []
    },
    {
        id: 12, dificultad: 1,
        mayorRaw: "Cochrane", menorRaw: "Serrano",
        mayorKeys: ["cochrane"], menorKeys: ["serrano"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Me encanta",
        comentario: null, testimonios: []
    },
    {
        id: 13, dificultad: 2,
        mayorRaw: "Blanco", menorRaw: "Serrano",
        mayorKeys: ["blanco"], menorKeys: ["serrano"],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Le agrada",
        comentario: null, testimonios: []
    },
    {
        id: 14, dificultad: 2,
        mayorRaw: "Cochrane", menorRaw: "Serrano",
        mayorKeys: ["cochrane"], menorKeys: ["serrano"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Costumbre",
        comentario: null, testimonios: []
    },
    {
        id: 15, dificultad: 1,
        mayorRaw: "Cochrane", menorRaw: "Serrano, Sotomayor, Blanco, Errázuriz",
        mayorKeys: ["cochrane"], menorKeys: ["serrano", "sotomayor", "blanco", "errazuriz"],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: "Seguridad", emociones: "Me encanta, lo adoro, nací aquí.",
        comentario: "Salgo todos los días, me encanta, camino por todas las calles, conozco a los malandrines.",
        testimonios: [
            { texto: "Salgo todos los días, me encanta, camino por todas las calles, conozco a los malandrines.", tipo: "positivo", keys: ["cochrane", "serrano", "sotomayor", "blanco", "errazuriz"] }
        ]
    },
    {
        id: 16, dificultad: 1,
        mayorRaw: "Todos de noche", menorRaw: "Todos de día",
        mayorKeys: [], menorKeys: [],
        generalTag: "Todos de noche / Todos de día",
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "si", descanso: "si",
        otro: null, emociones: "Lo bueno, lo malo, uno se queda con lo antiguo. Yo puedo caminar de noche, pero los asaltos ocurren.",
        comentario: "Nacido y criado, uno relaciona el recuerdo a la década que marca la vida. Me es cómodo, yo bajo del cerro y voy caminando al centro, me voy tranquilo.",
        testimonios: [
            { texto: "Nacido y criado, uno relaciona el recuerdo a la década que marca la vida. Me es cómodo, yo bajo del cerro y voy caminando al centro, me voy tranquilo (aunque de noche los asaltos ocurren).", tipo: "mixto", keys: [], esGeneral: true }
        ]
    },
    {
        id: 17, dificultad: 5,
        mayorRaw: "Todos", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        generalTag: "Todos",
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "si", descanso: "si",
        otro: null, emociones: "Disconformidad y decepción",
        comentario: "Soy un argentino que viene de turista, está todo mal señalizado, las calles están sucias y dejan mucho que desear.",
        testimonios: [
            { texto: "Soy un argentino que viene de turista, está todo mal señalizado, las calles están sucias y dejan mucho que desear.", tipo: "negativo", keys: [], esGeneral: true }
        ]
    },
    {
        id: 18, dificultad: 3,
        mayorRaw: "Clave", menorRaw: "Serrano y Sotomayor",
        mayorKeys: ["clave"], menorKeys: ["serrano", "sotomayor"],
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "«No hay nada» (Falta de espacios para adultos mayores)", emociones: "Interés por conversar",
        comentario: "Alejandro, 72 años. «En las calles no caben las sillas de ruedas», «El único acceso amplio es Sotomayor», «Hace falta lugar adecuado para la gente mayor». Los arreglos de la plaza suman 1300 millones. ¿Dónde uno se sienta? ¿Dónde traigo a mis nietos? La ciudad necesita espacios de esparcimiento y descanso.",
        testimonios: [
            { texto: "«En las calles no caben las sillas de ruedas». «Hace falta lugar adecuado para la gente mayor. ¿Dónde uno se sienta? ¿Dónde traigo a mis nietos? La ciudad necesita espacios de esparcimiento y descanso».", tipo: "negativo", keys: ["clave", "serrano"] },
            { texto: "«El único acceso amplio es Sotomayor. Si el adulto mayor sale, le ayuda a la familia».", tipo: "positivo", keys: ["sotomayor"] }
        ]
    },
    {
        id: 19, dificultad: 2,
        mayorRaw: "Clave", menorRaw: "",
        mayorKeys: ["clave"], menorKeys: [],
        veredas: null, cruces: null, ruido: null, iluminacion: null, descanso: null,
        otro: "«Nunca me ha pasado nada»", emociones: null,
        comentario: "«Ahora camino por Clave porque como cambiaron los recorridos de las micros, pasa locomoción, pero no me gusta caminar la calle entera, los ladrones arrancan por Clave, tienen calles, esquinas para escapar». «Nunca me ha pasado nada, para mí es seguro porque todos te conocen, yo tengo 67, toda la vida he vivido cerca de la plaza, que me encanta pero está deteriorado, algunos pintan murales y se ve lindo, pero no me gustan los rayados».",
        testimonios: [
            { texto: "«Ahora camino por Clave porque como cambiaron los recorridos de las micros, pasa locomoción, pero no me gusta caminar la calle entera, los ladrones arrancan por Clave, tienen calles y esquinas para escapar».", tipo: "negativo", keys: ["clave"] },
            { texto: "«Nunca me ha pasado nada, para mí es seguro porque todos te conocen, toda la vida he vivido cerca de la plaza, que me encanta pero está deteriorado; algunos pintan murales y se ve lindo, pero no me gustan los rayados».", tipo: "mixto", keys: ["clave"] }
        ]
    },
    {
        id: 20, dificultad: 5,
        mayorRaw: "Todos", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        generalTag: "Todos",
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "«Mucho miedo»", emociones: null,
        comentario: "«He vivido toda mi vida aquí». Mujer.",
        testimonios: [
            { texto: "«He vivido toda mi vida aquí» (expresa mucho miedo al circular).", tipo: "negativo", keys: [], esGeneral: true }
        ]
    },
    {
        id: 21, dificultad: 1,
        mayorRaw: "", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: "«Me encanta»", emociones: null,
        comentario: "«Llegué hace dos años». Mujer.",
        testimonios: [
            { texto: "«Llegué hace dos años. Me encanta».", tipo: "positivo", keys: [], esGeneral: true }
        ]
    },
    {
        id: 22, dificultad: 1,
        mayorRaw: "", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        commentKeys: ["blanco"],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: "«Uno ya cacha» (Mochila por delante)", emociones: null,
        comentario: "Mujer. Yo hago gimnasia, encuentro que Blanco es una calle piola; sobre la seguridad, uno ya cacha (indica su mochila colgada por delante).",
        testimonios: [
            { texto: "«Yo hago gimnasia, encuentro que Blanco es una calle piola; sobre la seguridad, uno ya cacha» (lleva su mochila colgada por delante por precaución).", tipo: "mixto", keys: ["blanco"] }
        ]
    },
    {
        id: 23, dificultad: 5,
        mayorRaw: "Cochrane", menorRaw: "Prat",
        mayorKeys: ["cochrane"], menorKeys: ["prat"],
        commentKeys: ["errazuriz"],
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "no", descanso: "si",
        otro: null, emociones: null,
        comentario: "Me gusta Prat, en Cochrane se estacionan los autos en las dos veredas. En Errázuriz no transita. «Me encanta (el Barrio Puerto), transito con cuidado, es un 5 de difícil, las calles están en mal estado».",
        testimonios: [
            { texto: "«En Cochrane se estacionan los autos en las dos veredas. Transito con cuidado, es un 5 de difícil, las calles están en mal estado».", tipo: "negativo", keys: ["cochrane"] },
            { texto: "«Me gusta Prat. Me encanta el Barrio Puerto».", tipo: "positivo", keys: ["prat"] },
            { texto: "En Errázuriz prefiere no transitar por el mal estado de las calles.", tipo: "negativo", keys: ["errazuriz"] }
        ]
    },
    {
        id: 24, dificultad: 5,
        mayorRaw: "Blanco", menorRaw: "",
        mayorKeys: ["blanco"], menorKeys: [],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "si", descanso: "si",
        otro: "Abandono", emociones: "Preocupación",
        comentario: "«Todas las calles están rotas, Blanco está abandonado, todo destruido, no hay propuestas para el escándalo del patrimonio».",
        testimonios: [
            { texto: "«Todas las calles están rotas, Blanco está abandonado, todo destruido, no hay propuestas para el escándalo del patrimonio».", tipo: "negativo", keys: ["blanco"] }
        ]
    },
    {
        id: 25, dificultad: 5,
        mayorRaw: "Todas", menorRaw: "Prat",
        mayorKeys: [], menorKeys: ["prat"],
        generalTag: "Todas",
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "Es muy difícil", emociones: null,
        comentario: "«Yo tengo 85, voy al gimnasio, sobre las calles del Barrio Puerto no las recomiendo jamás, es muy difícil».",
        testimonios: [
            { texto: "«Yo tengo 85, voy al gimnasio, sobre las calles del Barrio Puerto no las recomiendo jamás, es muy difícil» (rescata Prat como menor dificultad).", tipo: "negativo", keys: ["prat"], esGeneral: true }
        ]
    },
    {
        id: 26, dificultad: 1,
        mayorRaw: "Cochrane", menorRaw: "Serrano",
        mayorKeys: ["cochrane"], menorKeys: ["serrano"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "si", descanso: "no",
        otro: "Delincuencia", emociones: "Tranquilidad",
        comentario: "«No tengo ninguna discapacidad, soy buena para caminar, me encanta el Barrio Puerto, en Viña me desespero porque no conozco, soy nacida y criada en Valparaíso».",
        testimonios: [
            { texto: "«No tengo ninguna discapacidad, soy buena para caminar, me encanta el Barrio Puerto, en Viña me desespero porque no conozco, soy nacida y criada en Valparaíso».", tipo: "positivo", keys: ["cochrane", "serrano"] }
        ]
    },
    {
        id: 27, dificultad: 1,
        mayorRaw: "Blanco", menorRaw: "Serrano, Cochrane",
        mayorKeys: ["blanco"], menorKeys: ["serrano", "cochrane"],
        espacios: [{ nombre: "Plaza Echaurren", rol: "Referencia", keys: ["echaurren"] }],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "si", descanso: "si",
        otro: "Paradero de colectivos y taxis en Plaza Echaurren", emociones: "Se sentía seguro de lo que hablaba",
        comentario: "Explicó que los colectivos llegaban hasta Cordillera y los demás eran taxis ($1500). «Serrano es la más fácil de caminar».",
        testimonios: [
            { texto: "«Serrano es la más fácil de caminar».", tipo: "positivo", keys: ["serrano"] },
            { texto: "En el paradero de Plaza Echaurren los colectivos llegan hasta Cordillera y los taxis asisten a personas mayores.", tipo: "positivo", keys: ["echaurren", "cochrane", "blanco"] }
        ]
    },
    {
        id: 28, dificultad: 1,
        mayorRaw: "Blanco", menorRaw: "Serrano, Cochrane",
        mayorKeys: ["blanco"], menorKeys: ["serrano", "cochrane"],
        espacios: [{ nombre: "Plaza Echaurren", rol: "Referencia", keys: ["echaurren"] }],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "si", descanso: "si",
        otro: "Paradero de colectivos y taxis en Plaza Echaurren", emociones: "Explicaba sus ideas conversando con su amigo de 87 años",
        comentario: "«Hay un poco de inseguridad, somos habituales, aquí no entran los turistas». «Cochrane es caminable, Blanco no, es muy solo».",
        testimonios: [
            { texto: "«Hay un poco de inseguridad, somos habituales, aquí no entran los turistas. Blanco no es caminable, es muy solo».", tipo: "negativo", keys: ["blanco", "echaurren"] },
            { texto: "«Cochrane y Serrano son caminables».", tipo: "positivo", keys: ["cochrane", "serrano"] }
        ]
    },
    {
        id: 29, dificultad: 2,
        mayorRaw: "Ninguno", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        generalTag: "Ninguno",
        espacios: [{ nombre: "Plaza Echaurren", rol: "Referencia", keys: ["echaurren"] }],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "si", descanso: "si",
        otro: "Desorden administrativo, suciedad, droga", emociones: "Enojo con el mundo, pero aceptó acceder a la encuesta",
        comentario: "83 años, sentado en la Plaza Echaurren esperando a su hijo para ir a pescar: «Me da nostalgia el Barrio Puerto, yo soy de toda la vida de aquí, soy jibiero, tengo una embarcación del paralelo 33. No te confíes de nadie».",
        testimonios: [
            { texto: "«Me da nostalgia el Barrio Puerto, yo soy de toda la vida de aquí, soy jibiero, tengo una embarcación. No te confíes de nadie» (sentado en Plaza Echaurren).", tipo: "mixto", keys: ["echaurren"], esGeneral: true }
        ]
    },
    {
        id: 30, dificultad: 1,
        mayorRaw: "Ninguno", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        generalTag: "Ninguno",
        espacios: [{ nombre: "Plaza Echaurren", rol: "Referencia", keys: ["echaurren"] }],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "si", descanso: "si",
        otro: "Compañía del sector", emociones: "Nostalgia y disposición en conversar",
        comentario: "«Muy lindo el recuerdo, siempre te encuentras con la misma gente, aquí en la plaza nos cuidamos, les llamamos la atención a la gente que vemos destruyendo. Es pacífico, nos conocemos».",
        testimonios: [
            { texto: "«Muy lindo el recuerdo, siempre te encuentras con la misma gente, aquí en la plaza nos cuidamos, les llamamos la atención a la gente que vemos destruyendo. Es pacífico, nos conocemos».", tipo: "positivo", keys: ["echaurren"], esGeneral: true }
        ]
    },
    {
        id: 31, dificultad: 3,
        mayorRaw: "", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "Movilidad colectiva en adultos mayores", emociones: "Disposición en conversar",
        comentario: "52 años: «Uso mucho la micro, los choferes andan drogados... el que haya harto cerro impide la movilidad, es una aventura, y el transporte no para; ven a la abuelita con el burrito y le hacen el quite».",
        testimonios: [
            { texto: "«El que haya harto cerro impide la movilidad, es una aventura, y el transporte público no para; ven a la abuelita con el burrito y le hacen el quite».", tipo: "negativo", keys: [], esGeneral: true }
        ]
    },
    {
        id: 32, dificultad: 5,
        mayorRaw: "Todos", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        generalTag: "Todos",
        espacios: [{ nombre: "Plaza Echaurren", rol: "Referencia", keys: ["echaurren"] }],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "si", descanso: "si",
        otro: "Estado de los árboles en la Plaza Echaurren", emociones: "Tranquilidad, sentado con sus amigos",
        comentario: "«Es difícil caminar porque las raíces de los árboles levantan el suelo y eso lo hace irregular, están llenas de hoyos las calles, está abandonado, dejado».",
        testimonios: [
            { texto: "«Es difícil caminar porque las raíces de los árboles levantan el suelo en la Plaza Echaurren y eso lo hace irregular; están llenas de hoyos las calles, está abandonado, dejado».", tipo: "negativo", keys: ["echaurren"], esGeneral: true }
        ]
    },
    {
        id: 33, dificultad: 5,
        mayorRaw: "Todos", menorRaw: "",
        mayorKeys: [], menorKeys: [],
        generalTag: "Todos",
        commentKeys: ["serrano"],
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "Falta de espacios con sombra", emociones: "Aceptación, ligero optimismo y agradecimiento con Dios",
        comentario: "Lorena, 54 años (vende en la vereda de Serrano): «En el entorno todos me conocen, me ubican todos. Bajo todos los días tipo 3-4 y a las 5 me encierro, sólo ando de día.Aquí me regalaron este balde con almohada y me siento. Tengo que estar mirando mis cosas, el otro día una persona en situación de calle me pateó las cosas».",
        testimonios: [
            { texto: "«Me dedico a mi trabajo en la vereda de Serrano, en el entorno todos me conocen, me ubican todos».", tipo: "positivo", keys: ["serrano"] },
            { texto: "«Sólo ando de día, a las 5 me encierro. Me siento en un balde con almohada y tengo que estar mirando mis cosas por agresiones en la calle».", tipo: "negativo", keys: ["serrano"], esGeneral: true }
        ]
    },
    {
        id: 34, dificultad: 2,
        mayorRaw: "Cochrane", menorRaw: "Serrano, Prat",
        mayorKeys: ["cochrane"], menorKeys: ["serrano", "prat"],
        veredas: "si", cruces: "no", ruido: "si", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Costumbre y cariño",
        comentario: "Baja todos los sábados al mercado a comprar pescado. «En Cochrane las micros pasan pegadas a la vereda». Mujer.",
        testimonios: [
            { texto: "«En Cochrane las micros pasan pegadas a la vereda».", tipo: "negativo", keys: ["cochrane"] },
            { texto: "Baja todos los sábados con costumbre y cariño al mercado por Serrano y Prat.", tipo: "positivo", keys: ["serrano", "prat"] }
        ]
    },
    {
        id: 35, dificultad: 4,
        mayorRaw: "Blanco, Clave", menorRaw: "Serrano",
        mayorKeys: ["blanco", "clave"], menorKeys: ["serrano"],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "si",
        otro: null, emociones: "Inseguridad y cansancio",
        comentario: "«Las baldosas sueltas son una trampa, uno pisa y salta el agua sucia». «Para sentarse hay que irse a la plaza y casi siempre está llena». Hombre.",
        testimonios: [
            { texto: "«Las baldosas sueltas son una trampa, uno pisa y salta el agua sucia. Para sentarse hay que irse a la plaza y casi siempre está llena».", tipo: "negativo", keys: ["blanco", "clave", "serrano"] }
        ]
    },
    {
        id: 36, dificultad: 4,
        mayorRaw: "Cochrane, Almte. Goñi", menorRaw: "Sotomayor",
        mayorKeys: ["cochrane", "goni"], menorKeys: ["sotomayor"],
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "no", descanso: "si",
        otro: null, emociones: "Preocupación (por las caídas)",
        comentario: "«Por Sotomayor se puede ir más tranquila porque es ancha, pero para cruzar hay que esperar harto». Mujer.",
        testimonios: [
            { texto: "«Por Sotomayor se puede ir más tranquila porque es ancha».", tipo: "positivo", keys: ["sotomayor"] },
            { texto: "«Para cruzar hay que esperar harto» (preocupación por caídas en Cochrane y Almte. Goñi).", tipo: "negativo", keys: ["cochrane", "goni", "sotomayor"] }
        ]
    },
    {
        id: 37, dificultad: 5,
        mayorRaw: "Todos, sobre todo Cochrane y Blanco", menorRaw: "Prat",
        mayorKeys: ["cochrane", "blanco"], menorKeys: ["prat"],
        generalTag: "Todos",
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "no", descanso: "si",
        otro: "Tiempo de los semáforos", emociones: "Miedo y rabia",
        comentario: "«Me operaron hace tres meses y salir al centro es una pesadilla, el semáforo dura nada y con la muleta no alcanzo a cruzar». Cruza solo cuando hay más gente esperando. Mujer.",
        testimonios: [
            { texto: "«Me operaron hace tres meses y salir al centro es una pesadilla, el semáforo dura nada y con la muleta no alcanzo a cruzar» (cruza solo cuando hay más gente esperando).", tipo: "negativo", keys: ["cochrane", "blanco", "prat"], esGeneral: true }
        ]
    },
    {
        id: 38, dificultad: 3,
        mayorRaw: "Cochrane, Almte. Muñoz", menorRaw: "Plaza Sotomayor, Serrano",
        mayorKeys: ["cochrane", "munoz"], menorKeys: ["serrano"],
        espacios: [{ nombre: "Plaza Sotomayor", rol: "Menor", keys: ["sotomayor"] }],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Desorientación",
        comentario: "«Hace años que no venía, el barrio es lindo pero está muy descuidado».",
        testimonios: [
            { texto: "«Hace años que no venía, el barrio es lindo pero está muy descuidado».", tipo: "mixto", keys: ["cochrane", "munoz", "serrano", "sotomayor"] }
        ]
    },
    {
        id: 39, dificultad: 2,
        mayorRaw: "Cochrane", menorRaw: "Serrano",
        mayorKeys: ["cochrane"], menorKeys: ["serrano"],
        veredas: "si", cruces: "no", ruido: "si", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Resignación",
        comentario: "Mujer, vende en Serrano hace como 20 años. «Una ya se acostumbró, pero los sábados se llena de gente y la vereda no da». «Los parlantes de los locales a veces no dejan ni conversar».",
        testimonios: [
            { texto: "«Una ya se acostumbró, pero los sábados se llena de gente y la vereda no da. Los parlantes de los locales a veces no dejan ni conversar».", tipo: "negativo", keys: ["cochrane", "serrano"] }
        ]
    },
    {
        id: 40, dificultad: 1,
        mayorRaw: "Ninguno", menorRaw: "Serrano, Sotomayor, Prat, Errázuriz",
        mayorKeys: [], menorKeys: ["serrano", "sotomayor", "prat", "errazuriz"],
        generalTag: "Ninguno",
        espacios: [{ nombre: "Plaza Echaurren", rol: "Referencia", keys: ["echaurren"] }],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: "Miedo a las caídas", emociones: "Tranquilidad, me siento en casa",
        comentario: "Hombre, vive en el sector desde niño y se junta con amigos en la Plaza Echaurren los sábados. «Uno ya sabe por dónde ir, el que viene de afuera se pierde».",
        testimonios: [
            { texto: "Vive en el sector desde niño y se junta con amigos en la Plaza Echaurren los sábados: «Uno ya sabe por dónde ir, me siento en casa; el que viene de afuera se pierde».", tipo: "positivo", keys: ["serrano", "sotomayor", "prat", "errazuriz", "echaurren"] }
        ]
    },
    {
        id: 41, dificultad: 5,
        mayorRaw: "Todas", menorRaw: "Sotomayor",
        mayorKeys: [], menorKeys: ["sotomayor"],
        generalTag: "Todas",
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "si", descanso: "si",
        otro: null, emociones: "Miedo e impotencia",
        comentario: "«Antes caminaba solo hasta el puerto, ahora ni a la esquina me atrevo».",
        testimonios: [
            { texto: "«Antes caminaba solo hasta el puerto, ahora ni a la esquina me atrevo».", tipo: "negativo", keys: ["sotomayor"], esGeneral: true }
        ]
    },
    {
        id: 42, dificultad: 3,
        mayorRaw: "Clave, Almte. Goñi", menorRaw: "Serrano, Sotomayor",
        mayorKeys: ["clave", "goni"], menorKeys: ["serrano", "sotomayor"],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "no", descanso: "si",
        otro: "Falta de sombra", emociones: "Cansancio y calor",
        comentario: null, testimonios: []
    },
    {
        id: 43, dificultad: 4,
        mayorRaw: "Cochrane con Sotomayor, Blanco", menorRaw: "Prat",
        mayorKeys: ["blanco"], menorKeys: ["prat"],
        crucesEsp: [{ nombre: "Cruce Cochrane con Sotomayor", rol: "Mayor", keys: ["cochrane", "sotomayor"] }],
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "Locomoción y paraderos", emociones: "Molestia y ansiedad",
        comentario: "«Las micros no paran donde uno les hace la seña, hay que subirse casi corriendo». «No hay paradero con techo ni dónde sentarse». Hombre.",
        testimonios: [
            { texto: "«Las micros no paran donde uno les hace la seña, hay que subirse casi corriendo. No hay paradero con techo ni dónde sentarse».", tipo: "negativo", keys: ["cochrane", "sotomayor", "blanco", "prat"] }
        ]
    },
    {
        id: 44, dificultad: 3,
        mayorRaw: "Cochrane, Errázuriz", menorRaw: "Serrano",
        mayorKeys: ["cochrane", "errazuriz"], menorKeys: ["serrano"],
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "no", descanso: "si",
        otro: null, emociones: "Preocupación",
        comentario: "«En Serrano por lo menos se puede andar».",
        testimonios: [
            { texto: "«En Serrano por lo menos se puede andar» (en contraste con Cochrane y Errázuriz).", tipo: "positivo", keys: ["serrano"] },
            { texto: "Preocupación al transitar por Cochrane y Errázuriz por estado de veredas, cruces, ruido y falta de descanso.", tipo: "negativo", keys: ["cochrane", "errazuriz"] }
        ]
    },
    {
        id: 45, dificultad: 1,
        mayorRaw: "Ninguno", menorRaw: "Serrano, Sotomayor",
        mayorKeys: [], menorKeys: ["serrano", "sotomayor"],
        commentKeys: ["blanco"],
        generalTag: "Ninguno",
        veredas: "no", cruces: "no", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "Delincuencia de noche", emociones: "Nostalgia y pena",
        comentario: "Hombre, jubilado, trabajó en el puerto de joven. «Antes esto era otra cosa, había movimiento de verdad, ahora está botado». «De día no tengo problema, de noche no ando ni loco por Blanco».",
        testimonios: [
            { texto: "«Antes esto era otra cosa, había movimiento de verdad, ahora está botado. De día no tengo problema, de noche no ando ni loco por Blanco».", tipo: "negativo", keys: ["blanco"] },
            { texto: "De día transita sin problema por Serrano y Sotomayor.", tipo: "positivo", keys: ["serrano", "sotomayor"] }
        ]
    },
    {
        id: 46, dificultad: 5,
        mayorRaw: "Todas", menorRaw: "Sotomayor",
        mayorKeys: [], menorKeys: ["sotomayor"],
        generalTag: "Todas",
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: null, emociones: "Frustración e impotencia",
        comentario: "«Solo se puede por Sotomayor y aun así hay que esquivar hoyos». La cuidadora cuenta que no salen los días de lluvia.",
        testimonios: [
            { texto: "«Solo se puede por Sotomayor y aun así hay que esquivar hoyos» (la cuidadora cuenta que no salen los días de lluvia).", tipo: "mixto", keys: ["sotomayor"], esGeneral: true }
        ]
    },
    {
        id: 47, dificultad: 4,
        mayorRaw: "Prat, Sotomayor Serrano", menorRaw: "Blanco, Errázuriz",
        mayorKeys: ["prat", "sotomayor", "serrano"], menorKeys: ["blanco", "errazuriz"],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Sorpresa y atención",
        comentario: null, testimonios: []
    },
    {
        id: 48, dificultad: 3,
        mayorRaw: "Cochrane, Sotomayor", menorRaw: "Errázuriz",
        mayorKeys: ["cochrane", "sotomayor"], menorKeys: ["errazuriz"],
        veredas: "no", cruces: "si", ruido: "si", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Desorientación y atención activa",
        comentario: null, testimonios: []
    },
    {
        id: 49, dificultad: 2,
        mayorRaw: "Prat, Errázuriz blanco", menorRaw: "Cochrane a la izquierda y Serrano",
        mayorKeys: ["prat", "errazuriz", "blanco"], menorKeys: ["cochrane", "serrano"],
        veredas: "no", cruces: "no", ruido: "si", iluminacion: "si", descanso: "no",
        otro: null, emociones: "Miedo",
        comentario: "En general, busca comodidad.",
        testimonios: [
            { texto: "En general, busca comodidad al elegir por dónde caminar (prefiere Cochrane a la izquierda y Serrano frente a Prat, Errázuriz y Blanco).", tipo: "mixto", keys: ["prat", "errazuriz", "blanco", "cochrane", "serrano"] }
        ]
    },
    {
        id: 50, dificultad: 2,
        mayorRaw: "Blanco", menorRaw: "Prat, Plaza Sotomayor",
        mayorKeys: ["blanco"], menorKeys: ["prat"],
        espacios: [{ nombre: "Plaza Sotomayor", rol: "Menor", keys: ["sotomayor"] }],
        veredas: "si", cruces: "no", ruido: "si", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Desagrado",
        comentario: "Menciona veredas con excremento de perro.",
        testimonios: [
            { texto: "Menciona veredas con excremento de perro en Blanco.", tipo: "negativo", keys: ["blanco"] }
        ]
    },
    {
        id: 51, dificultad: 4,
        mayorRaw: "Cruce de Cochrane con Sotomayor", menorRaw: "Serrano",
        mayorKeys: [], menorKeys: ["serrano"],
        crucesEsp: [{ nombre: "Cruce de Cochrane con Sotomayor", rol: "Mayor", keys: ["cochrane", "sotomayor"] }],
        veredas: "no", cruces: "si", ruido: "no", iluminacion: "si", descanso: "no",
        otro: null, emociones: "Inseguridad al cruzar",
        comentario: "No alcanza a distinguir bien el color del semáforo; cruza siguiendo a la gente que va adelante.",
        testimonios: [
            { texto: "En el cruce de Cochrane con Sotomayor no alcanza a distinguir bien el color del semáforo y cruza siguiendo a la gente que va adelante.", tipo: "negativo", keys: ["cochrane", "sotomayor"] }
        ]
    },
    {
        id: 52, dificultad: 3,
        mayorRaw: "Almte. Goñi, Clave", menorRaw: "Plaza Echaurren",
        mayorKeys: ["goni", "clave"], menorKeys: [],
        espacios: [{ nombre: "Plaza Echaurren", rol: "Menor", keys: ["echaurren"] }],
        veredas: "si", cruces: "no", ruido: "no", iluminacion: "no", descanso: "si",
        otro: "Escaleras sin baranda", emociones: "Agobio",
        comentario: null, testimonios: []
    },
    {
        id: 53, dificultad: 2,
        mayorRaw: "Cochrane", menorRaw: "Sotomayor, Serrano, Prat",
        mayorKeys: ["cochrane"], menorKeys: ["sotomayor", "serrano", "prat"],
        veredas: "no", cruces: "no", ruido: "si", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Orgullo de poder salir solo",
        comentario: "Dice que claramente sería más fácil si las calles estuvieran mejor cuidadas.",
        testimonios: [
            { texto: "Siente orgullo de poder salir solo, aunque señala que claramente sería más fácil si las calles estuvieran mejor cuidadas.", tipo: "mixto", keys: ["cochrane", "sotomayor", "serrano", "prat"] }
        ]
    },
    {
        id: 54, dificultad: 5,
        mayorRaw: "Todas", menorRaw: "Ninguno",
        mayorKeys: [], menorKeys: [],
        generalTag: "Todas",
        veredas: "si", cruces: "si", ruido: "si", iluminacion: "si", descanso: "si",
        otro: "Tráfico", emociones: "Temor",
        comentario: "Sin su hijo no sale a la calle, dice que los autos pasan muy rápido.",
        testimonios: [
            { texto: "Sin su hijo no sale a la calle, dice que los autos pasan muy rápido.", tipo: "negativo", keys: [], esGeneral: true }
        ]
    },
    {
        id: 55, dificultad: 1,
        mayorRaw: "Ninguno", menorRaw: "Plaza Echaurren, Sotomayor, Cochrane",
        mayorKeys: [], menorKeys: ["sotomayor", "cochrane"],
        generalTag: "Ninguno",
        espacios: [{ nombre: "Plaza Echaurren", rol: "Menor", keys: ["echaurren"] }],
        veredas: "no", cruces: "no", ruido: "no", iluminacion: "no", descanso: "no",
        otro: null, emociones: "Pertenencia y orgullo",
        comentario: "Siempre ha vivido aquí, entonces no se le hace difícil movilizarse.",
        testimonios: [
            { texto: "Siempre ha vivido aquí, siente pertenencia y orgullo y no se le hace difícil movilizarse por Plaza Echaurren, Sotomayor y Cochrane.", tipo: "positivo", keys: ["echaurren", "sotomayor", "cochrane"] }
        ]
    },
    {
        id: 56, dificultad: 3,
        mayorRaw: "Almirante Goñi, Almirante Pérez, almirante Muñoz", menorRaw: "Sotomayor, puerto",
        mayorKeys: ["goni", "perez", "munoz"], menorKeys: ["sotomayor"],
        espacios: [{ nombre: "Puerto", rol: "Menor", keys: [] }],
        veredas: "si", cruces: "si", ruido: "no", iluminacion: "no", descanso: "si",
        otro: "Seguridad", emociones: "Miedo",
        comentario: "Evita lo más posible los pasajes pequeños, sobre todo después de las cinco de la tarde.",
        testimonios: [
            { texto: "Evita lo más posible los pasajes pequeños (Almirante Goñi, Almirante Pérez y Almirante Muñoz), sobre todo después de las cinco de la tarde.", tipo: "negativo", keys: ["goni", "perez", "munoz"] },
            { texto: "Prefiere circular por Sotomayor y el sector del Puerto.", tipo: "positivo", keys: ["sotomayor"] }
        ]
    }
];

function buildValparaisoStreetDetailsFromSurvey() {
    const detailsMap = {};

    // Resumen global de menciones generales en las 56 encuestas (sin mezclarlas con conteos de calles)
    let globalTodosCount = 0;
    let globalNingunoCount = 0;
    const generalTestimonies = [];

    VALPARAISO_SURVEY_RESPONSES.forEach((row) => {
        if (row.generalTag && row.generalTag.includes("Tod")) globalTodosCount++;
        if (row.generalTag && row.generalTag.includes("Ninguno")) globalNingunoCount++;
        (row.testimonios || []).forEach((t) => {
            if (t.esGeneral) {
                generalTestimonies.push(`[Encuesta general Barrio Puerto • Dif. ${row.dificultad}/5] ${t.texto}`);
            }
        });
    });

    VALPARAISO_RAW_RECORDS.forEach((rec) => {
        if (rec.type !== "horizontal" && rec.type !== "vertical") return;

        const bandId = rec.id;

        let mayorDirectCount = 0;
        let menorDirectCount = 0;
        const mayorDiffValues = [];
        const menorDiffValues = [];
        const associatedRows = [];
        const associatedRowIds = new Set();

        const crucesMap = new Map();
        const espaciosMap = new Map();
        const otrosAspectos = [];
        const emociones = [];
        const comentariosNegativos = [];
        const comentariosPositivos = [];
        const comentariosMixtos = [];

        VALPARAISO_SURVEY_RESPONSES.forEach((row) => {
            const mayorBandIds = expandValpoKeys(row.mayorKeys);
            const menorBandIds = expandValpoKeys(row.menorKeys);
            const commentBandIds = expandValpoKeys(row.commentKeys);

            const isMayor = mayorBandIds.includes(bandId);
            const isMenor = menorBandIds.includes(bandId);
            const isCommentRef = commentBandIds.includes(bandId);

            let isCruceRef = false;
            (row.crucesEsp || []).forEach((cr) => {
                const crBandIds = expandValpoKeys(cr.keys);
                if (crBandIds.includes(bandId)) {
                    isCruceRef = true;
                    const key = `${cr.nombre} (${cr.rol})`;
                    crucesMap.set(key, (crucesMap.get(key) || 0) + 1);
                }
            });

            let isEspacioRef = false;
            (row.espacios || []).forEach((esp) => {
                const espBandIds = expandValpoKeys(esp.keys);
                if (espBandIds.includes(bandId)) {
                    isEspacioRef = true;
                    const key = `${esp.nombre} (${esp.rol})`;
                    espaciosMap.set(key, (espaciosMap.get(key) || 0) + 1);
                }
            });

            if (isMayor) {
                mayorDirectCount++;
                if (typeof row.dificultad === "number") mayorDiffValues.push(row.dificultad);
            }
            if (isMenor) {
                menorDirectCount++;
                if (typeof row.dificultad === "number") menorDiffValues.push(row.dificultad);
            }

            const isAssociated = isMayor || isMenor || isCruceRef || isEspacioRef || isCommentRef;
            if (isAssociated && !associatedRowIds.has(row.id)) {
                associatedRowIds.add(row.id);
                associatedRows.push(row);

                const ctxLabel = isMayor
                    ? "Mayor"
                    : (isMenor ? "Menor" : (isCruceRef ? "Cruce" : "Ref."));

                if (row.otro) {
                    otrosAspectos.push({ texto: row.otro, contexto: ctxLabel });
                }
                if (row.emociones) {
                    emociones.push({ texto: row.emociones, contexto: ctxLabel });
                }
            }

            // Testimonios específicos asociados a esta banda
            (row.testimonios || []).forEach((t) => {
                const tBandIds = expandValpoKeys(t.keys);
                if (tBandIds.includes(bandId)) {
                    if (t.tipo === "negativo" && !comentariosNegativos.includes(t.texto)) {
                        comentariosNegativos.push(t.texto);
                    } else if (t.tipo === "positivo" && !comentariosPositivos.includes(t.texto)) {
                        comentariosPositivos.push(t.texto);
                    } else if (t.tipo === "mixto" && !comentariosMixtos.includes(t.texto)) {
                        comentariosMixtos.push(t.texto);
                    }
                }
            });
        });

        // Cálculos de dificultad percibida (escala 1 a 5) sin duplicar encuestados
        const allDiffValues = associatedRows
            .map((r) => r.dificultad)
            .filter((v) => typeof v === "number");

        const calcMean = (arr) => (arr.length > 0
            ? arr.reduce((a, b) => a + b, 0) / arr.length
            : null);

        const mediaGeneral = calcMean(allDiffValues);
        const mediaEnMayor = calcMean(mayorDiffValues);
        const mediaEnMenor = calcMean(menorDiffValues);

        const levelCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        allDiffValues.forEach((v) => {
            if (levelCounts[v] !== undefined) levelCounts[v]++;
        });

        const distribucionNiveles = [1, 2, 3, 4, 5].map((lvl) => {
            const count = levelCounts[lvl];
            const pct = allDiffValues.length > 0 ? (count / allDiffValues.length) * 100 : 0;
            return { nivel: lvl, count, pct };
        });

        // Cálculos de las 5 dimensiones urbanas (excluyendo respuestas sin información del denominador)
        function computeUrbanDim(fieldKey) {
            let si = 0;
            let no = 0;
            let sinInfo = 0;

            associatedRows.forEach((r) => {
                if (r[fieldKey] === "si") si++;
                else if (r[fieldKey] === "no") no++;
                else sinInfo++;
            });

            const validTotal = si + no;
            if (validTotal === 0) return null;

            return {
                si,
                no,
                validTotal,
                sinInfo,
                pctSi: (si / validTotal) * 100,
                pctNo: (no / validTotal) * 100
            };
        }

        // Incorporar referencias de cruces, plazas y resumen general del barrio sin mezclarlos con las calles
        crucesMap.forEach((count, label) => {
            otrosAspectos.unshift({
                texto: `${label}: ${count} ${count === 1 ? "mención" : "menciones"}`,
                contexto: "Cruce"
            });
        });

        espaciosMap.forEach((count, label) => {
            otrosAspectos.push({
                texto: `Espacio vinculado — ${label}: ${count}`,
                contexto: "Ref."
            });
        });

        // Añadir contexto general del barrio («Todos / Todas») debidamente identificado en testimonios mixtos/contextuales
        const contextualMixtos = [...comentariosMixtos];
        generalTestimonies.slice(0, 3).forEach((gt) => {
            if (!contextualMixtos.includes(gt)) {
                contextualMixtos.push(gt);
            }
        });

        detailsMap[bandId] = {
            id: bandId,
            name: rec.name,
            isValparaisoSurvey: true,
            difficultyStats: {
                mayorDificultad: mayorDirectCount,
                menorDificultad: menorDirectCount,
                mediaDificultad: mediaGeneral,
                mediaEnMayor,
                mediaEnMenor,
                totalEncuestasAsociadas: associatedRows.length,
                distribucionNiveles,
                globalTodosCount,
                globalNingunoCount
            },
            urbanAspects: {
                estadoCallesVeredas: computeUrbanDim("veredas"),
                crucesOrientacion: computeUrbanDim("cruces"),
                ruido: computeUrbanDim("ruido"),
                iluminacion: computeUrbanDim("iluminacion"),
                espaciosDescanso: computeUrbanDim("descanso")
            },
            comentariosNegativos,
            comentariosPositivos,
            comentariosMixtos: contextualMixtos,
            otrosAspectos,
            emociones
        };
    });

    return detailsMap;
}

const VALPARAISO_STREET_DETAILS = buildValparaisoStreetDetailsFromSurvey();

// ==========================================================
// 4. MÓDULO DE COMPOSICIÓN VISUAL DE BANDAS Y MOTOR CROMÁTICO
//    (Altura proporcional, Mezcla perceptual, Escala 1-9 y Descomposición en 9 capas)
// ==========================================================

const COLOR_TIE_PRIORITY = {
    green: 1,
    yellow: 2,
    red: 3
};

/**
 * Calcula el rango global de respuestas totales [minTotal, maxTotal] entre los modelos
 * para mantener proporciones visuales de altura coherentes entre Buenos Aires y Valparaíso.
 */
function computeGlobalBandTotalScale(recordSets = [BUENOS_AIRES_RAW_RECORDS, VALPARAISO_RAW_RECORDS]) {
    let minTotal = Infinity;
    let maxTotal = -Infinity;

    recordSets.forEach((records) => {
        (records || []).forEach((rec) => {
            if (rec.type !== "horizontal" && rec.type !== "vertical") return;
            const total = (Number(rec.green) || 0) + (Number(rec.yellow) || 0) + (Number(rec.red) || 0);
            if (total > 0) {
                if (total < minTotal) minTotal = total;
                if (total > maxTotal) maxTotal = total;
            }
        });
    });

    const safeMin = Number.isFinite(minTotal) ? minTotal : 1;
    const safeMax = Number.isFinite(maxTotal) && maxTotal > safeMin ? maxTotal : Math.max(28, safeMin + 1);

    return {
        minTotal: safeMin,
        maxTotal: safeMax
    };
}

/**
 * Calcula la altura física estable de la banda principal (en reposo y durante el hover)
 * y su elevación máxima tipo montaña en hover/selección proporcionalmente al total real de respuestas de la calle.
 * Es completamente independiente del límite de 9 bandas secundarias.
 */
function computePrincipalBandHeight(totalResponses, totalScale = null) {
    const scale = totalScale || computeGlobalBandTotalScale();
    const {
        minPrincipalHeight,
        maxPrincipalHeight,
        minHoverElevation,
        maxHoverElevation
    } = SCENE_CONFIG.bandDefaults;

    const safeTotal = Math.max(0, Number(totalResponses) || 0);
    const span = Math.max(1, scale.maxTotal - scale.minTotal);
    const normalizedTotal = safeTotal > 0
        ? THREE.MathUtils.clamp((safeTotal - scale.minTotal) / span, 0, 1)
        : 0;

    // Escala proporcional suavizada para conservar diferencias claras entre pocas y muchas respuestas
    const heightCurve = Math.pow(normalizedTotal, 0.88);
    const principalHeight = THREE.MathUtils.lerp(minPrincipalHeight, maxPrincipalHeight, heightCurve);
    const hoverElevation = THREE.MathUtils.lerp(minHoverElevation, maxHoverElevation, heightCurve);

    return {
        totalResponses: safeTotal,
        normalizedTotal,
        principalHeight: Number(principalHeight.toFixed(4)),
        hoverElevation: Number(hoverElevation.toFixed(4))
    };
}

/**
 * Conversiones perceptuales sRGB <-> OKLab para mezclar colores manteniendo
 * luminosidad, saturación e identidad cromática sin producir tonos marrones ni apagados.
 */
function srgbChannelToLinear(c) {
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearChannelToSrgb(c) {
    const clamped = THREE.MathUtils.clamp(c, 0, 1);
    return clamped <= 0.0031308
        ? 12.92 * clamped
        : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
}

function srgbToOklab(r, g, b) {
    const lr = srgbChannelToLinear(r);
    const lg = srgbChannelToLinear(g);
    const lb = srgbChannelToLinear(b);

    const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
    const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
    const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

    return {
        L: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
        a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
        b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    };
}

function oklabToSrgb(L, a, b) {
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s = s_ * s_ * s_;

    const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const lb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

    return {
        r: linearChannelToSrgb(lr),
        g: linearChannelToSrgb(lg),
        b: linearChannelToSrgb(lb)
    };
}

/**
 * Obtiene el color base de referencia del sistema para una categoría ('green' | 'yellow' | 'red').
 */
function getBaseCategoryReferenceColor(categoryKey) {
    const hexMap = SCENE_CONFIG.chromatic.baseHex;
    const hex = (hexMap && hexMap[categoryKey]) || "#888888";
    return new THREE.Color(hex);
}

/**
 * Calcula las escalas globales de respuestas dominantes por categoría ('green', 'yellow', 'red')
 * entre ambos modelos para normalizar proporcionalmente la animación ondulatoria sin valores manuales.
 */
function computeGlobalDominantCategoryScale(recordSets = [BUENOS_AIRES_RAW_RECORDS, VALPARAISO_RAW_RECORDS]) {
    const scaleByCat = {
        green: { min: Infinity, max: -Infinity },
        yellow: { min: Infinity, max: -Infinity },
        red: { min: Infinity, max: -Infinity }
    };

    recordSets.forEach((records) => {
        (records || []).forEach((rec) => {
            if (rec.type !== "horizontal" && rec.type !== "vertical") return;
            const g = Math.max(0, Number(rec.green) || 0);
            const y = Math.max(0, Number(rec.yellow) || 0);
            const r = Math.max(0, Number(rec.red) || 0);
            if (g > 0) {
                if (g < scaleByCat.green.min) scaleByCat.green.min = g;
                if (g > scaleByCat.green.max) scaleByCat.green.max = g;
            }
            if (y > 0) {
                if (y < scaleByCat.yellow.min) scaleByCat.yellow.min = y;
                if (y > scaleByCat.yellow.max) scaleByCat.yellow.max = y;
            }
            if (r > 0) {
                if (r < scaleByCat.red.min) scaleByCat.red.min = r;
                if (r > scaleByCat.red.max) scaleByCat.red.max = r;
            }
        });
    });

    ["green", "yellow", "red"].forEach((key) => {
        if (!Number.isFinite(scaleByCat[key].min)) scaleByCat[key].min = 1;
        if (!Number.isFinite(scaleByCat[key].max) || scaleByCat[key].max <= scaleByCat[key].min) {
            scaleByCat[key].max = Math.max(10, scaleByCat[key].min + 1);
        }
    });

    return scaleByCat;
}

/**
 * Determina el color predominante ('red' | 'yellow' | 'green') de una banda a partir de sus conteos reales.
 */
function determineBandPredominantColor(counts) {
    const green = Math.max(0, Number(counts.green) || 0);
    const yellow = Math.max(0, Number(counts.yellow) || 0);
    const red = Math.max(0, Number(counts.red) || 0);
    const maxCount = Math.max(green, yellow, red);

    const dominantKeys = [];
    if (green === maxCount && maxCount > 0) dominantKeys.push("green");
    if (yellow === maxCount && maxCount > 0) dominantKeys.push("yellow");
    if (red === maxCount && maxCount > 0) dominantKeys.push("red");

    let predominantCategory = "Mixta";
    let primaryCategoryKey = "green";

    if (dominantKeys.length === 1) {
        primaryCategoryKey = dominantKeys[0];
        predominantCategory =
            primaryCategoryKey === "green"
                ? "Verde"
                : (primaryCategoryKey === "yellow" ? "Amarillo" : "Rojo");
    } else if (dominantKeys.length > 1) {
        // En caso de empate exacto entre dos colores dominantes, conservar dominantKeys
        // y elegir como referencia primaria el de mayor actividad para desempate interno
        if (dominantKeys.includes("red")) primaryCategoryKey = "red";
        else if (dominantKeys.includes("yellow")) primaryCategoryKey = "yellow";
        else primaryCategoryKey = "green";
    }

    return {
        dominantKeys,
        primaryCategoryKey,
        predominantCategory,
        isTied: dominantKeys.length > 1
    };
}

/**
 * Obtiene la cantidad de respuestas correspondientes al color predominante de una banda.
 */
function getPredominantColorResponseCount(counts) {
    const green = Math.max(0, Number(counts.green) || 0);
    const yellow = Math.max(0, Number(counts.yellow) || 0);
    const red = Math.max(0, Number(counts.red) || 0);
    return Math.max(green, yellow, red);
}

/**
 * Calcula la amplitud vertical de la animación ondulatoria según el color predominante
 * y la cantidad de respuestas de dicho color predominante (Secciones 2.2, 2.3 y 2.4).
 */
function computeBandWaveAmplitude(counts, dominantScale = null) {
    const scale = dominantScale || computeGlobalDominantCategoryScale();
    const waveCfg = SCENE_CONFIG.bandDefaults.waveAnimation;
    const { dominantKeys } = determineBandPredominantColor(counts);
    const dominantCount = getPredominantColorResponseCount(counts);

    if (dominantCount <= 0 || dominantKeys.length === 0) {
        return {
            amplitude: 0,
            normalizedDominantCount: 0,
            dominantCount: 0
        };
    }

    let amplitudeSum = 0;
    let normCountSum = 0;

    dominantKeys.forEach((catKey) => {
        const catWave = waveCfg.categories[catKey] || waveCfg.categories.green;
        const catScale = scale[catKey] || { min: 1, max: 20 };
        const span = Math.max(1, catScale.max - catScale.min);
        const linearNorm = THREE.MathUtils.clamp((dominantCount - catScale.min) / span, 0, 1);
        const shapedNorm = Math.pow(linearNorm, catWave.countExponent || 0.85);
        const catAmp = THREE.MathUtils.lerp(catWave.minAmplitude, catWave.maxAmplitude, shapedNorm);

        amplitudeSum += catAmp;
        normCountSum += linearNorm;
    });

    const rawAmplitude = amplitudeSum / dominantKeys.length;
    const clampedAmplitude = THREE.MathUtils.clamp(
        rawAmplitude,
        0,
        waveCfg.maxGlobalAmplitudeLimit || 0.72
    );

    return {
        amplitude: Number(clampedAmplitude.toFixed(4)),
        normalizedDominantCount: Number((normCountSum / dominantKeys.length).toFixed(4)),
        dominantCount
    };
}

/**
 * Calcula la velocidad de oscilación, número de onda longitudinal, variación de fase
 * y perfil de suavidad/brusquedad de cada banda a partir de sus datos reales (Sección 2.4).
 */
function computeBandWaveSpeedAndProfile(counts, dominantScale = null, seedRecord = {}) {
    const scale = dominantScale || computeGlobalDominantCategoryScale();
    const waveCfg = SCENE_CONFIG.bandDefaults.waveAnimation;
    const { dominantKeys, primaryCategoryKey, predominantCategory } = determineBandPredominantColor(counts);
    const dominantCount = getPredominantColorResponseCount(counts);

    if (dominantCount <= 0 || dominantKeys.length === 0) {
        return {
            motionStyle: "wave",
            tremorWeight: 0.0,
            lateralTremorRatio: 0.0,
            speed: 1.0,
            waveNumber: 1.0,
            sharpness: 0.0,
            phaseOffset: 0.0,
            secondaryPhaseOffset: 0.0,
            tertiaryPhaseOffset: 0.0,
            primaryCategoryKey,
            predominantCategory
        };
    }

    let speedSum = 0;
    let waveNumberSum = 0;
    let sharpnessSum = 0;
    let tremorWeightSum = 0;
    let lateralTremorRatioSum = 0;

    dominantKeys.forEach((catKey) => {
        const catWave = waveCfg.categories[catKey] || waveCfg.categories.green;
        const catScale = scale[catKey] || { min: 1, max: 20 };
        const span = Math.max(1, catScale.max - catScale.min);
        const linearNorm = THREE.MathUtils.clamp((dominantCount - catScale.min) / span, 0, 1);
        const shapedNorm = Math.pow(linearNorm, catWave.countExponent || 0.85);

        speedSum += THREE.MathUtils.lerp(catWave.minSpeed, catWave.maxSpeed, shapedNorm);
        waveNumberSum += catWave.waveNumber;
        sharpnessSum += THREE.MathUtils.lerp(catWave.sharpness * 0.78, catWave.sharpness, shapedNorm);
        tremorWeightSum += catWave.motionStyle === "tremor" ? 1.0 : 0.0;
        lateralTremorRatioSum += catWave.lateralTremorRatio || 0.0;
    });

    const kCount = dominantKeys.length;
    const speed = Number((speedSum / kCount).toFixed(4));
    const waveNumber = Number((waveNumberSum / kCount).toFixed(4));
    const sharpness = Number(THREE.MathUtils.clamp(sharpnessSum / kCount, 0, 0.88).toFixed(4));
    const tremorWeight = Number((tremorWeightSum / kCount).toFixed(4));
    const lateralTremorRatio = Number((lateralTremorRatioSum / kCount).toFixed(4));
    const motionStyle = tremorWeight >= 0.5 ? "tremor" : "wave";

    // Desfase determinista derivado del identificador y coordenadas de la banda para evitar sincronización rígida
    const idStr = String(seedRecord.id || seedRecord.name || "");
    let hash = 0;
    for (let i = 0; i < idStr.length; i++) {
        hash = ((hash << 5) - hash + idStr.charCodeAt(i)) | 0;
    }
    const geomX = (seedRecord.customGeom && seedRecord.customGeom.x) || (seedRecord.colIndex || 0) * 7.3;
    const geomZ = (seedRecord.customGeom && seedRecord.customGeom.z) || (seedRecord.rowIndex || 0) * 9.1;
    const phaseOffset = Number(
        (((Math.abs(hash) % 360) * (Math.PI / 180)) + geomX * 0.37 + geomZ * 0.53).toFixed(4)
    );
    const secondaryPhaseOffset = Number((phaseOffset * 1.618 + 1.13).toFixed(4));
    const tertiaryPhaseOffset = Number((phaseOffset * 2.414 + 2.71).toFixed(4));

    return {
        motionStyle,
        tremorWeight,
        lateralTremorRatio,
        speed,
        waveNumber,
        sharpness,
        phaseOffset,
        secondaryPhaseOffset,
        tertiaryPhaseOffset,
        primaryCategoryKey,
        predominantCategory
    };
}

/**
 * Calcula de forma independiente los parámetros de micro-oscilación horizontal para bandas
 * con predominancia roja, escalando proporcionalmente según la cantidad de respuestas rojas (Secciones 3.3 y 3.4).
 */
function computeBandHorizontalMicroOscillationParams(counts, dominantScale = null, seedRecord = {}) {
    const scale = dominantScale || computeGlobalDominantCategoryScale();
    const waveCfg = SCENE_CONFIG.bandDefaults.waveAnimation;
    const microCfg = (waveCfg && waveCfg.redHorizontalMicroOscillation) || {};
    const { dominantKeys, primaryCategoryKey } = determineBandPredominantColor(counts);
    const dominantCount = getPredominantColorResponseCount(counts);

    // Aplicable exclusivamente cuando el rojo es el color predominante
    const isRedPredominant = primaryCategoryKey === "red" && dominantKeys.length === 1 && dominantCount > 0;
    if (!isRedPredominant || !microCfg.enabled) {
        return {
            enabled: false,
            amplitude: 0.0,
            frequency: 0.0,
            spatialWaveNumber: microCfg.spatialWaveNumber || 2.15,
            secondaryFreqRatio: microCfg.secondaryFreqRatio || 1.618,
            secondaryAmpRatio: microCfg.secondaryAmpRatio || 0.35,
            hoverRetention: microCfg.hoverRetention || 0.45,
            normalizedRedIntensity: 0.0,
            phaseOffset1: 0.0,
            phaseOffset2: 0.0
        };
    }

    const redScale = scale.red || { min: 1, max: 20 };
    const span = Math.max(1, redScale.max - redScale.min);
    const linearNorm = THREE.MathUtils.clamp((dominantCount - redScale.min) / span, 0, 1);
    const shapedNorm = Math.pow(linearNorm, microCfg.countExponent || 0.88);

    const amplitude = Number(
        THREE.MathUtils.lerp(microCfg.minAmplitude || 0.022, microCfg.maxAmplitude || 0.115, shapedNorm).toFixed(4)
    );
    const frequency = Number(
        THREE.MathUtils.lerp(microCfg.minFrequency || 4.85, microCfg.maxFrequency || 7.45, shapedNorm).toFixed(4)
    );

    const idStr = String(seedRecord.id || seedRecord.name || "");
    let hash = 0;
    for (let i = 0; i < idStr.length; i++) {
        hash = ((hash << 5) - hash + idStr.charCodeAt(i)) | 0;
    }
    const geomX = (seedRecord.customGeom && seedRecord.customGeom.x) || (seedRecord.colIndex || 0) * 6.7;
    const geomZ = (seedRecord.customGeom && seedRecord.customGeom.z) || (seedRecord.rowIndex || 0) * 8.3;
    const phaseOffset1 = Number((((Math.abs(hash) % 360) * (Math.PI / 180)) + geomX * 0.61 - geomZ * 0.43 + 0.78).toFixed(4));
    const phaseOffset2 = Number((phaseOffset1 * 1.732 + 2.09).toFixed(4));

    return {
        enabled: true,
        amplitude,
        frequency,
        spatialWaveNumber: microCfg.spatialWaveNumber || 2.15,
        secondaryFreqRatio: microCfg.secondaryFreqRatio || 1.618,
        secondaryAmpRatio: microCfg.secondaryAmpRatio || 0.35,
        hoverRetention: microCfg.hoverRetention || 0.45,
        normalizedRedIntensity: Number(shapedNorm.toFixed(4)),
        phaseOffset1,
        phaseOffset2
    };
}

/**
 * Integra todos los parámetros configurables de la animación ondulatoria vertical,
 * micro-oscilaciones horizontales y estelas dobles de una banda (Secciones 2 y 3).
 */
function computeBandWaveParameters(counts, dominantScale = null, seedRecord = {}) {
    const waveCfg = SCENE_CONFIG.bandDefaults.waveAnimation;
    const ampInfo = computeBandWaveAmplitude(counts, dominantScale);
    const profileInfo = computeBandWaveSpeedAndProfile(counts, dominantScale, seedRecord);
    const horizontalMicroOscillation = computeBandHorizontalMicroOscillationParams(counts, dominantScale, seedRecord);

    const minDisplacement = waveCfg.minDisplacementFloorOffset || 0.0;
    const maxDisplacement = Number(
        Math.min(waveCfg.maxGlobalAmplitudeLimit || 0.72, minDisplacement + ampInfo.amplitude).toFixed(4)
    );

    const hasRedDualTrails =
        Boolean(waveCfg.redDualTrails && waveCfg.redDualTrails.enabled) &&
        profileInfo.primaryCategoryKey === "red" &&
        profileInfo.predominantCategory === "Rojo";

    return {
        motionStyle: "wave",
        predominantCategory: profileInfo.predominantCategory,
        primaryCategoryKey: profileInfo.primaryCategoryKey,
        dominantCount: ampInfo.dominantCount,
        normalizedDominantCount: ampInfo.normalizedDominantCount,
        amplitude: ampInfo.amplitude,
        speed: profileInfo.speed,
        waveNumber: profileInfo.waveNumber,
        sharpness: profileInfo.sharpness,
        phaseOffset: profileInfo.phaseOffset,
        secondaryPhaseOffset: profileInfo.secondaryPhaseOffset,
        tertiaryPhaseOffset: profileInfo.tertiaryPhaseOffset,
        minDisplacement,
        maxDisplacement,
        horizontalMicroOscillation,
        hasRedDualTrails
    };
}

/**
 * Escala de intensidad de 1 a 9 cuando una banda tiene respuestas de UN SOLO color (Sección 4 y 7).
 * Ajustada para que las bandas con pocas respuestas (niveles 1 a 3, como Almirante Muñoz o Sotomayor)
 * conserven una presencia tonal clara e identidad cromática nítida sin verse excesivamente blanquecinas.
 */
function computeSingleColorIntensity(categoryKey, count) {
    const maxScale = SCENE_CONFIG.chromatic.singleColorScaleMax || 9;
    const safeCount = Math.max(1, Number(count) || 1);
    const clampedLevel = THREE.MathUtils.clamp(safeCount, 1, maxScale);
    const linearT = (clampedLevel - 1) / Math.max(1, maxScale - 1);
    const smoothT = Math.pow(linearT, 0.72);

    const baseColor = getBaseCategoryReferenceColor(categoryKey);
    const baseHSL = { h: 0, s: 0, l: 0 };
    baseColor.getHSL(baseHSL);

    // Nivel 1: tono ligeramente más luminoso pero con saturación firme y cuerpo cromático claro -> Nivel 9: tono base intenso
    const catCfg = SCENE_CONFIG.chromatic.categories[categoryKey];
    const lightAtLevel1 = catCfg ? catCfg.maxLight : (categoryKey === "yellow" ? 0.55 : 0.53);
    const lightAtLevel9 = catCfg ? catCfg.minLight : 0.44;
    const satAtLevel1 = catCfg ? catCfg.minSat : 0.68;
    const satAtLevel9 = catCfg ? Math.max(catCfg.maxSat, baseHSL.s) : 0.86;

    const targetSat = THREE.MathUtils.lerp(satAtLevel1, satAtLevel9, smoothT);
    const targetLight = THREE.MathUtils.lerp(lightAtLevel1, lightAtLevel9, smoothT);

    const resultColor = new THREE.Color();
    resultColor.setHSL(baseHSL.h, targetSat, targetLight);

    return {
        color: resultColor,
        intensityLevel: clampedLevel,
        normalizedIntensity: THREE.MathUtils.lerp(
            SCENE_CONFIG.chromatic.minNormalizedIntensity,
            SCENE_CONFIG.chromatic.maxNormalizedIntensity,
            smoothT
        ),
        isSingleColor: true
    };
}

/**
 * Ajusta la saturación y luminosidad perceptual de mezclas cromáticas con pocas respuestas
 * para evitar colores blanquecinos o lavados (Sección 4: Almirante Muñoz, Sotomayor, Serrano y Prat).
 */
function adjustLowResponseChromaticIntensity(mixedColor, counts, clampedTotalLevel) {
    const hsl = { h: 0, s: 0, l: 0 };
    mixedColor.getHSL(hsl);

    const green = Math.max(0, Number(counts.green) || 0);
    const yellow = Math.max(0, Number(counts.yellow) || 0);
    const red = Math.max(0, Number(counts.red) || 0);
    const total = Math.max(1, green + yellow + red);

    // Las tonalidades verde-amarillentas (chartreuse/lima: hue 0.12..0.44) tienen alta luminancia
    // relativa en sRGB; controlar su luminosidad evita que se perciban blanquecinas bajo las luces 3D
    const isWarmGreenYellowHue = hsl.h >= 0.11 && hsl.h <= 0.44;
    const maxAllowedLight = isWarmGreenYellowHue ? 0.47 : 0.51;
    const minAllowedLight = isWarmGreenYellowHue ? 0.40 : 0.43;

    const levelNorm = (THREE.MathUtils.clamp(clampedTotalLevel, 1, 9) - 1) / 8;
    const targetLightBand = THREE.MathUtils.lerp(maxAllowedLight, minAllowedLight, levelNorm * 0.65);

    const finalSat = THREE.MathUtils.clamp(
        Math.max(hsl.s, isWarmGreenYellowHue ? 0.74 : 0.70),
        0.70,
        0.90
    );
    const finalLight = THREE.MathUtils.clamp(
        THREE.MathUtils.lerp(hsl.l, targetLightBand, 0.72),
        minAllowedLight,
        maxAllowedLight
    );

    // Si coexisten verde y rojo con predominio claro o empate verde-amarillo (ej. Sotomayor 1 y 2),
    // asegurar que la cancelación del eje a en OKLab no desplace el matiz hacia un tono pálido indefinido
    let finalHue = hsl.h;
    if (green > 0 && red > 0 && green >= red) {
        const greenYellowRatio = yellow / Math.max(1, green + yellow);
        const idealGreenYellowHue = THREE.MathUtils.lerp(144 / 360, 56 / 360, greenYellowRatio);
        finalHue = THREE.MathUtils.lerp(hsl.h, idealGreenYellowHue, 0.45);
    }

    mixedColor.setHSL(finalHue, finalSat, finalLight);
    return mixedColor;
}

/**
 * Calcula el color representativo de la banda principal a partir de la composición
 * completa de respuestas verdes, amarillas y rojas (Secciones 4, 6 y 7).
 * - Si solo existe 1 color con respuestas > 0: aplica la escala de intensidad 1 a 9.
 * - Si existen 2 o 3 colores: realiza una mezcla cromática proporcional y perceptualmente
 *   equilibrada en OKLab con preservación de croma y luminosidad controlada.
 */
function computeProportionalChromaticMix(counts) {
    const green = Math.max(0, Number(counts.green) || 0);
    const yellow = Math.max(0, Number(counts.yellow) || 0);
    const red = Math.max(0, Number(counts.red) || 0);
    const total = green + yellow + red;

    const activeEntries = [
        { key: "green", count: green },
        { key: "yellow", count: yellow },
        { key: "red", count: red }
    ].filter((item) => item.count > 0);

    if (activeEntries.length === 0 || total === 0) {
        const neutral = new THREE.Color(0x808080);
        return {
            primaryColor: neutral,
            componentColors: [neutral.clone()],
            activeColorCount: 0,
            intensityLevel: 0,
            normalizedIntensity: SCENE_CONFIG.chromatic.minNormalizedIntensity
        };
    }

    // Caso 1: Un único color presente -> Escala de intensidad de 1 a 9 con presencia tonal reforzada
    if (activeEntries.length === 1) {
        const only = activeEntries[0];
        const singleResult = computeSingleColorIntensity(only.key, only.count);
        return {
            primaryColor: singleResult.color,
            componentColors: [singleResult.color.clone()],
            activeColorCount: 1,
            intensityLevel: singleResult.intensityLevel,
            normalizedIntensity: singleResult.normalizedIntensity
        };
    }

    // Caso 2: Dos o tres colores presentes -> Mezcla cromática proporcional en OKLab + preservación perceptual
    const pG = green / total;
    const pY = yellow / total;
    const pR = red / total;

    const cG = getBaseCategoryReferenceColor("green");
    const cY = getBaseCategoryReferenceColor("yellow");
    const cR = getBaseCategoryReferenceColor("red");

    const labG = srgbToOklab(cG.r, cG.g, cG.b);
    const labY = srgbToOklab(cY.r, cY.g, cY.b);
    const labR = srgbToOklab(cR.r, cR.g, cR.b);

    const chromaG = Math.hypot(labG.a, labG.b);
    const chromaY = Math.hypot(labY.a, labY.b);
    const chromaR = Math.hypot(labR.a, labR.b);

    const Lmix = pG * labG.L + pY * labY.L + pR * labR.L;
    let amix = pG * labG.a + pY * labY.a + pR * labR.a;
    let bmix = pG * labG.b + pY * labY.b + pR * labR.b;

    // Preservar el croma perceptual para evitar que mezclas verde+rojo o verde+amarillo pierdan saturación
    const rawChroma = Math.hypot(amix, bmix);
    const idealChroma = pG * chromaG + pY * chromaY + pR * chromaR;
    const targetChroma = THREE.MathUtils.lerp(rawChroma, idealChroma, 0.84);

    if (rawChroma > 0.0001) {
        const scale = targetChroma / rawChroma;
        amix *= scale;
        bmix *= scale;
    } else {
        amix = 0.0;
        bmix = targetChroma;
    }

    const targetL = THREE.MathUtils.clamp(Lmix * 0.94, 0.60, 0.74);
    const srgb = oklabToSrgb(targetL, amix, bmix);
    const mixedColor = new THREE.Color(srgb.r, srgb.g, srgb.b);

    const clampedTotalLevel = THREE.MathUtils.clamp(total, 1, 9);
    adjustLowResponseChromaticIntensity(mixedColor, { green, yellow, red }, clampedTotalLevel);

    const componentColors = activeEntries.map((entry) => getBaseCategoryReferenceColor(entry.key));
    const normalizedIntensity = THREE.MathUtils.lerp(
        SCENE_CONFIG.chromatic.minNormalizedIntensity,
        SCENE_CONFIG.chromatic.maxNormalizedIntensity,
        (clampedTotalLevel - 1) / 8
    );

    return {
        primaryColor: mixedColor,
        componentColors,
        activeColorCount: activeEntries.length,
        intensityLevel: clampedTotalLevel,
        normalizedIntensity
    };
}

/**
 * Ordena dinámicamente los grupos de colores con respuestas (> 0) de mayor a menor cantidad.
 * En caso de empate utiliza un criterio determinista consistente (verde -> amarillo -> rojo).
 */
function orderSecondaryColorGroups(counts) {
    const entries = [
        { key: "green", label: "Verde", count: Math.max(0, Number(counts.green) || 0) },
        { key: "yellow", label: "Amarillo", count: Math.max(0, Number(counts.yellow) || 0) },
        { key: "red", label: "Rojo", count: Math.max(0, Number(counts.red) || 0) }
    ].filter((item) => item.count > 0);

    entries.sort((a, b) => {
        if (b.count !== a.count) {
            return b.count - a.count;
        }
        return (COLOR_TIE_PRIORITY[a.key] || 99) - (COLOR_TIE_PRIORITY[b.key] || 99);
    });

    return entries;
}

/**
 * Calcula la distribución de hasta 9 bandas secundarias (Secciones 2, 3, 4 y 8).
 * - Si total <= 9: representación exacta 1 a 1 (cada respuesta genera 1 banda secundaria).
 * - Si total > 9: distribuye exactamente 9 bandas de forma proporcional (Método de Restos Mayores
 *   con garantía de mínimo 1 banda para cada color presente con respuestas > 0 y preservación de orden).
 * - Nunca asigna bandas a colores con 0 respuestas ni altera el total real de la calle.
 */
function distributeSecondaryBands(counts, maxBands = SCENE_CONFIG.bandDefaults.maxSecondaryBands) {
    const orderedGroups = orderSecondaryColorGroups(counts);
    const realTotal = orderedGroups.reduce((acc, g) => acc + g.count, 0);

    if (realTotal === 0 || orderedGroups.length === 0) {
        return {
            realTotal: 0,
            totalSecondaryBands: 0,
            isApproximated: false,
            groups: [],
            layers: []
        };
    }

    let allocatedGroups = [];
    const isApproximated = realTotal > maxBands;

    if (!isApproximated) {
        // Representación 1:1 exacta cuando el total es <= 9
        allocatedGroups = orderedGroups.map((g, idx) => ({
            ...g,
            rank: idx,
            exactQuota: g.count,
            allocatedBands: g.count
        }));
    } else {
        // Aproximación matemática proporcional a exactamente `maxBands` (9) capas
        const quotas = orderedGroups.map((g, idx) => {
            const exactQuota = (g.count / realTotal) * maxBands;
            // Garantizar al menos 1 banda para cada color presente (> 0 respuestas)
            const baseBands = Math.max(1, Math.floor(exactQuota));
            return {
                ...g,
                rank: idx,
                exactQuota,
                allocatedBands: baseBands,
                remainder: exactQuota - baseBands
            };
        });

        let currentSum = quotas.reduce((acc, q) => acc + q.allocatedBands, 0);

        // Si quedan bandas por repartir hasta completar 9, asignar por restos mayores
        while (currentSum < maxBands) {
            const remaining = maxBands - currentSum;

            // Si hay un empate exacto en conteo entre dos grupos y solo queda 1 banda,
            // priorizar un grupo no empatado para no romper la igualdad visual del empate
            let candidateOrder = [...quotas].sort((a, b) => {
                if (Math.abs(b.remainder - a.remainder) > 1e-6) {
                    return b.remainder - a.remainder;
                }
                return a.rank - b.rank;
            });

            if (remaining === 1 && quotas.length === 3) {
                const topCandidate = candidateOrder[0];
                const tiedPartner = quotas.find(
                    (q) => q.key !== topCandidate.key &&
                        q.count === topCandidate.count &&
                        q.allocatedBands === topCandidate.allocatedBands
                );
                if (tiedPartner) {
                    const untied = quotas.find((q) => q.count !== topCandidate.count);
                    if (untied) {
                        untied.allocatedBands += 1;
                        untied.remainder -= 1;
                        currentSum += 1;
                        continue;
                    }
                }
            }

            const best = candidateOrder[0];
            best.allocatedBands += 1;
            best.remainder -= 1;
            currentSum += 1;
        }

        // Si por garantía de mínimo 1 se excedió maxBands, reducir del grupo con mayor holgura (> 1)
        while (currentSum > maxBands) {
            const reducible = [...quotas]
                .filter((q) => q.allocatedBands > 1)
                .sort((a, b) => a.remainder - b.remainder || b.allocatedBands - a.allocatedBands);

            if (reducible.length === 0) break;
            reducible[0].allocatedBands -= 1;
            currentSum -= 1;
        }

        // Garantizar monotonía respecto al orden de mayor a menor cantidad real
        for (let i = 0; i < quotas.length - 1; i++) {
            if (quotas[i].count > quotas[i + 1].count && quotas[i].allocatedBands < quotas[i + 1].allocatedBands) {
                const temp = quotas[i].allocatedBands;
                quotas[i].allocatedBands = quotas[i + 1].allocatedBands;
                quotas[i + 1].allocatedBands = temp;
            }
        }

        allocatedGroups = quotas;
    }

    // Construir la lista plana de capas secundarias de arriba (debajo de la banda principal) hacia abajo (superficie)
    const layers = [];
    const totalSecondaryBands = allocatedGroups.reduce((acc, g) => acc + g.allocatedBands, 0);

    allocatedGroups.forEach((group) => {
        const baseColor = getBaseCategoryReferenceColor(group.key);
        for (let idxInGroup = 0; idxInGroup < group.allocatedBands; idxInGroup++) {
            layers.push({
                layerIndex: layers.length,
                totalLayers: totalSecondaryBands,
                categoryKey: group.key,
                categoryLabel: group.label,
                groupRank: group.rank,
                indexInGroup: idxInGroup,
                groupAllocatedCount: group.allocatedBands,
                groupRawCount: group.count,
                color: baseColor.clone()
            });
        }
    });

    return {
        realTotal,
        totalSecondaryBands,
        isApproximated,
        groups: allocatedGroups,
        layers
    };
}

class ChromaticDataEngine {
    constructor(rawRecords, streetDetailsMap, expectedValidation, globalTotalScale = null, globalDominantScale = null) {
        this.recordsById = new Map();
        this.streetDetailsById = streetDetailsMap || {};
        this.expectedValidation = expectedValidation || null;
        this.globalTotalScale = globalTotalScale || computeGlobalBandTotalScale();
        this.globalDominantScale = globalDominantScale || computeGlobalDominantCategoryScale();
        this.minDominantCount = 1;
        this.maxDominantCount = 18;
        this.validationSummary = null;

        this.loadRecords(rawRecords);
    }

    loadRecords(rawRecords) {
        this.recordsById.clear();

        let minDom = Infinity;
        let maxDom = -Infinity;

        rawRecords.forEach((rec) => {
            const domCount = Math.max(rec.green, rec.yellow, rec.red);
            if (domCount > 0) {
                if (domCount < minDom) minDom = domCount;
                if (domCount > maxDom) maxDom = domCount;
            }
        });

        this.minDominantCount = Number.isFinite(minDom) ? minDom : 1;
        this.maxDominantCount = Number.isFinite(maxDom) && maxDom > this.minDominantCount
            ? maxDom
            : this.minDominantCount + 1;

        rawRecords.forEach((raw) => {
            const processed = this.processRecord(raw);
            this.recordsById.set(processed.id, processed);
        });

        this.validationSummary = this.validateGlobalTotals();
    }

    processRecord(raw) {
        const green = Number(raw.green) || 0;
        const yellow = Number(raw.yellow) || 0;
        const red = Number(raw.red) || 0;
        const total = green + yellow + red;

        const pctGreen = total > 0 ? Number(((green / total) * 100).toFixed(1)) : 0.0;
        const pctYellow = total > 0 ? Number(((yellow / total) * 100).toFixed(1)) : 0.0;
        const pctRed = total > 0 ? Number(((red / total) * 100).toFixed(1)) : 0.0;

        const { dominantKeys, predominantCategory, primaryCategoryKey } = determineBandPredominantColor({
            green,
            yellow,
            red
        });
        const maxCount = getPredominantColorResponseCount({ green, yellow, red });

        // 1. Mezcla cromática proporcional (2-3 colores) o escala de intensidad 1-9 (1 solo color)
        const chromaticResult = this.computeVisualColor(
            { green, yellow, red },
            dominantKeys
        );

        // 2. Altura de la banda principal basada exclusivamente en el total real de respuestas
        const heightMetrics = computePrincipalBandHeight(total, this.globalTotalScale);

        // 3. Descomposición en hasta 9 bandas secundarias ordenadas de mayor a menor cantidad
        const secondaryDistribution = distributeSecondaryBands(
            { green, yellow, red },
            SCENE_CONFIG.bandDefaults.maxSecondaryBands
        );

        // 4. Parámetros de animación ondulatoria basados en el color predominante y su cantidad de respuestas
        const waveParameters = computeBandWaveParameters(
            { green, yellow, red },
            this.globalDominantScale,
            raw
        );

        return {
            ...raw,
            green,
            yellow,
            red,
            total,
            pctGreen,
            pctYellow,
            pctRed,
            dominantCount: maxCount,
            dominantKeys,
            primaryCategoryKey,
            predominantCategory,
            normalizedIntensity: chromaticResult.normalizedIntensity,
            intensityLevel: chromaticResult.intensityLevel,
            activeColorCount: chromaticResult.activeColorCount,
            visualColor: chromaticResult.primaryColor,
            visualColorHex: `#${chromaticResult.primaryColor.getHexString()}`,
            componentColors: chromaticResult.componentColors,
            isMixed: chromaticResult.activeColorCount > 1,
            principalHeight: heightMetrics.principalHeight,
            hoverElevation: heightMetrics.hoverElevation,
            normalizedTotalHeight: heightMetrics.normalizedTotal,
            secondaryDistribution,
            waveParameters,
            details: this.streetDetailsById[raw.id] || null
        };
    }

    getCategoryColorAtIntensity(categoryKey, intensity) {
        const catCfg = SCENE_CONFIG.chromatic.categories[categoryKey];
        if (!catCfg) return new THREE.Color(0x888888);

        const sat = THREE.MathUtils.lerp(catCfg.minSat, catCfg.maxSat, intensity);
        const light = THREE.MathUtils.lerp(catCfg.minLight, catCfg.maxLight, intensity);

        const color = new THREE.Color();
        color.setHSL(catCfg.hue, sat, light);
        return color;
    }

    computeVisualColor(counts) {
        return computeProportionalChromaticMix(counts);
    }

    mixColorsPerceptually(colors, weights) {
        if (colors.length === 0) return new THREE.Color(0x808080);
        if (colors.length === 1) return colors[0].clone();

        let totalW = 0;
        let LAcc = 0;
        let aAcc = 0;
        let bAcc = 0;
        let chromaAcc = 0;
        let satAcc = 0;
        let lightAcc = 0;

        const hslTemp = { h: 0, s: 0, l: 0 };

        for (let i = 0; i < colors.length; i++) {
            const w = weights[i] !== undefined ? weights[i] : 1;
            const c = colors[i];
            c.getHSL(hslTemp);
            const lab = srgbToOklab(c.r, c.g, c.b);

            totalW += w;
            LAcc += lab.L * w;
            aAcc += lab.a * w;
            bAcc += lab.b * w;
            chromaAcc += Math.hypot(lab.a, lab.b) * w;
            satAcc += hslTemp.s * w;
            lightAcc += hslTemp.l * w;
        }

        const Lmix = LAcc / totalW;
        let amix = aAcc / totalW;
        let bmix = bAcc / totalW;
        const rawChroma = Math.hypot(amix, bmix);
        const idealChroma = chromaAcc / totalW;
        const targetChroma = THREE.MathUtils.lerp(rawChroma, idealChroma, 0.80);

        if (rawChroma > 0.0001) {
            const scale = targetChroma / rawChroma;
            amix *= scale;
            bmix *= scale;
        }

        const srgb = oklabToSrgb(THREE.MathUtils.clamp(Lmix, 0.58, 0.72), amix, bmix);
        const mixed = new THREE.Color(srgb.r, srgb.g, srgb.b);

        mixed.getHSL(hslTemp);
        const targetSat = THREE.MathUtils.clamp(Math.max(hslTemp.s, (satAcc / totalW) * 0.96), 0.68, 0.90);
        const targetLight = THREE.MathUtils.clamp(lightAcc / totalW, 0.41, 0.51);
        mixed.setHSL(hslTemp.h, targetSat, targetLight);

        return mixed;
    }

    computeIntersectionColor(recordH, recordV) {
        const sameSingleCategory =
            !recordH.isMixed &&
            !recordV.isMixed &&
            recordH.dominantKeys[0] === recordV.dominantKeys[0];

        if (sameSingleCategory) {
            const categoryKey = recordH.dominantKeys[0];
            const combinedDominant = recordH.dominantCount + recordV.dominantCount;
            const maxPossibleCombo = this.maxDominantCount * 1.65;
            const comboNorm = THREE.MathUtils.clamp(
                (combinedDominant - this.minDominantCount) / Math.max(1, maxPossibleCombo - this.minDominantCount),
                0,
                1
            );

            const baseCat = SCENE_CONFIG.chromatic.categories[categoryKey];
            const sat = THREE.MathUtils.clamp(
                THREE.MathUtils.lerp(baseCat.minSat + 0.04, Math.min(0.92, baseCat.maxSat + 0.06), comboNorm),
                0.68,
                0.92
            );
            const light = THREE.MathUtils.clamp(
                THREE.MathUtils.lerp(baseCat.maxLight, baseCat.minLight, comboNorm),
                0.41,
                0.52
            );

            const boosted = new THREE.Color();
            boosted.setHSL(baseCat.hue, sat, light);
            return boosted;
        }

        const wH = Math.max(1, recordH.dominantCount);
        const wV = Math.max(1, recordV.dominantCount);
        return this.mixColorsPerceptually(
            [recordH.visualColor, recordV.visualColor],
            [wH, wV]
        );
    }

    computeInactiveLabelColors(record) {
        const baseHSL = { h: 0, s: 0, l: 0 };
        record.visualColor.getHSL(baseHSL);

        const darkFill = new THREE.Color();
        const darkLight = THREE.MathUtils.clamp(baseHSL.l * 0.28, 0.13, 0.20);
        const darkSat = THREE.MathUtils.clamp(baseHSL.s * 1.05, 0.48, 0.90);
        darkFill.setHSL(baseHSL.h, darkSat, darkLight);

        const rimColor = new THREE.Color();
        rimColor.setHSL(
            baseHSL.h,
            THREE.MathUtils.clamp(baseHSL.s * 0.95, 0.45, 0.88),
            THREE.MathUtils.clamp(baseHSL.l * 1.18, 0.48, 0.68)
        );

        return { darkFill, rimColor };
    }

    computeActiveDynamicContrast(record, camera, labelWorldPos, bandElevationRatio) {
        const baseHSL = { h: 0, s: 0, l: 0 };
        record.visualColor.getHSL(baseHSL);

        let viewPitchFactor = 0.35;
        if (camera) {
            const toCam = new THREE.Vector3().subVectors(camera.position, labelWorldPos).normalize();
            viewPitchFactor = THREE.MathUtils.clamp(Math.pow(Math.max(0, toCam.y), 1.8), 0, 1);
        }

        const sceneBgColor = new THREE.Color(SCENE_CONFIG.surface.baseColor);
        const effectiveBg = sceneBgColor.clone().lerp(
            record.visualColor,
            viewPitchFactor * (1.0 - bandElevationRatio * 0.45)
        );

        const bgLum = 0.2126 * effectiveBg.r + 0.7152 * effectiveBg.g + 0.0722 * effectiveBg.b;

        const activeTextColor = new THREE.Color();
        let contrastNeedFactor = 0.5;

        if (bgLum < 0.34) {
            const targetLight = THREE.MathUtils.clamp(0.86 + (0.34 - bgLum) * 0.22, 0.82, 0.94);
            const targetSat = THREE.MathUtils.clamp(baseHSL.s * 0.85, 0.52, 0.88);
            activeTextColor.setHSL(baseHSL.h, targetSat, targetLight);
            contrastNeedFactor = THREE.MathUtils.clamp(0.55 + (0.34 - bgLum) * 0.9, 0.45, 0.95);
        } else {
            const targetLight = THREE.MathUtils.clamp(0.12, 0.08, 0.16);
            const targetSat = THREE.MathUtils.clamp(baseHSL.s * 1.1, 0.55, 0.92);
            activeTextColor.setHSL(baseHSL.h, targetSat, targetLight);
            contrastNeedFactor = 0.45;
        }

        const glowColor = new THREE.Color();
        glowColor.setHSL(baseHSL.h, THREE.MathUtils.clamp(baseHSL.s, 0.55, 0.92), 0.58);

        return { activeTextColor, glowColor, contrastNeedFactor };
    }

    validateGlobalTotals() {
        let sumG = 0;
        let sumY = 0;
        let sumR = 0;

        this.recordsById.forEach((rec) => {
            sumG += rec.green;
            sumY += rec.yellow;
            sumR += rec.red;
        });

        const total = sumG + sumY + sumR;
        const pctG = total > 0 ? Number(((sumG / total) * 100).toFixed(1)) : 0;
        const pctY = total > 0 ? Number(((sumY / total) * 100).toFixed(1)) : 0;
        const pctR = total > 0 ? Number(((sumR / total) * 100).toFixed(1)) : 0;

        const isValid = this.expectedValidation
            ? (
                sumG === this.expectedValidation.green &&
                sumY === this.expectedValidation.yellow &&
                sumR === this.expectedValidation.red &&
                total === this.expectedValidation.total
            )
            : true;

        return {
            green: sumG,
            yellow: sumY,
            red: sumR,
            total,
            pctGreen: pctG,
            pctYellow: pctY,
            pctRed: pctR,
            isValid
        };
    }

    getRecord(id) {
        return this.recordsById.get(id) || null;
    }

    getStreetDetails(id) {
        return this.streetDetailsById[id] || null;
    }
}

// ==========================================================
// 5. GENERADORES DE TEXTURAS CON TIPOGRAFÍA POPPINS Y HALO 3D
// ==========================================================

function createBandLabelTextures(text) {
    const canvasW = 512;
    const canvasH = 128;
    const aspect = canvasW / canvasH;
    const fontSpec = '600 48px "Poppins", "Segoe UI", sans-serif';

    const glyphCanvas = document.createElement("canvas");
    glyphCanvas.width = canvasW;
    glyphCanvas.height = canvasH;
    const ctx = glyphCanvas.getContext("2d");

    ctx.clearRect(0, 0, canvasW, canvasH);
    ctx.font = fontSpec;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(text, canvasW * 0.5, canvasH * 0.5);

    const glyphTexture = new THREE.CanvasTexture(glyphCanvas);
    glyphTexture.minFilter = THREE.LinearFilter;
    glyphTexture.magFilter = THREE.LinearFilter;
    glyphTexture.needsUpdate = true;

    const backplateCanvas = document.createElement("canvas");
    backplateCanvas.width = canvasW;
    backplateCanvas.height = canvasH;
    const bCtx = backplateCanvas.getContext("2d");

    bCtx.clearRect(0, 0, canvasW, canvasH);
    bCtx.font = fontSpec;
    bCtx.textAlign = "center";
    bCtx.textBaseline = "middle";
    bCtx.lineJoin = "round";
    bCtx.lineWidth = 10;
    bCtx.strokeStyle = "rgba(255, 255, 255, 0.94)";
    bCtx.strokeText(text, canvasW * 0.5, canvasH * 0.5);

    const outlineTexture = new THREE.CanvasTexture(backplateCanvas);
    outlineTexture.minFilter = THREE.LinearFilter;
    outlineTexture.magFilter = THREE.LinearFilter;
    outlineTexture.needsUpdate = true;

    const bloomCanvas = document.createElement("canvas");
    bloomCanvas.width = canvasW;
    bloomCanvas.height = canvasH;
    const gCtx = bloomCanvas.getContext("2d");

    gCtx.clearRect(0, 0, canvasW, canvasH);
    const radial = gCtx.createRadialGradient(
        canvasW * 0.5, canvasH * 0.5, 4,
        canvasW * 0.5, canvasH * 0.5, canvasW * 0.34
    );
    radial.addColorStop(0, "rgba(255, 255, 255, 0.44)");
    radial.addColorStop(0.55, "rgba(255, 255, 255, 0.16)");
    radial.addColorStop(1, "rgba(255, 255, 255, 0.0)");

    gCtx.fillStyle = radial;
    gCtx.fillRect(0, 0, canvasW, canvasH);

    gCtx.font = fontSpec;
    gCtx.textAlign = "center";
    gCtx.textBaseline = "middle";
    gCtx.shadowColor = "#ffffff";
    gCtx.shadowBlur = 22;
    gCtx.fillStyle = "rgba(255, 255, 255, 0.65)";
    gCtx.fillText(text, canvasW * 0.5, canvasH * 0.5);

    const bloomTexture = new THREE.CanvasTexture(bloomCanvas);
    bloomTexture.minFilter = THREE.LinearFilter;
    bloomTexture.magFilter = THREE.LinearFilter;
    bloomTexture.needsUpdate = true;

    return { glyphTexture, outlineTexture, bloomTexture, aspect };
}

function createStaticLandmarkTexture(lines, options = {}) {
    const {
        color = "#94a3b8",
        fontWeight = "600",
        italic = false
    } = options;

    const canvasW = 512;
    const canvasH = 160;
    const aspect = canvasW / canvasH;

    const canvas = document.createElement("canvas");
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvasW, canvasH);
    const stylePrefix = italic ? "italic " : "";
    ctx.font = `${stylePrefix}${fontWeight} 38px "Poppins", "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;

    const lineArray = Array.isArray(lines) ? lines : [lines];
    const lineHeight = 44;
    const startY = canvasH * 0.5 - ((lineArray.length - 1) * lineHeight) * 0.5;

    lineArray.forEach((line, idx) => {
        ctx.fillText(line, canvasW * 0.5, startY + idx * lineHeight);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;

    return { texture: tex, aspect };
}

function createBandAuraTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    grad.addColorStop(0.0, "rgba(255, 255, 255, 0.85)");
    grad.addColorStop(0.45, "rgba(255, 255, 255, 0.38)");
    grad.addColorStop(1.0, "rgba(255, 255, 255, 0.0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);

    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
}

const SHARED_BAND_AURA_TEXTURE = createBandAuraTexture();

// ==========================================================
// 6. ETIQUETA 3D DE BANDA (Crecimiento en Hover + Silueta Gris)
// ==========================================================

class BandLabel3D {
    constructor(config, band, parentGroup, dataEngine) {
        this.config = config;
        this.id = config.id;
        this.bandId = config.bandId;
        this.band = band;
        this.parentGroup = parentGroup;
        this.dataEngine = dataEngine;

        this.orientationProgress = 0;
        this.currentScale = 1.0;

        this.qInactive = new THREE.Quaternion();
        this.qActive = new THREE.Quaternion();
        this.lookMatrix = new THREE.Matrix4();
        this.upVector = new THREE.Vector3(0, 1, 0);

        this.inactiveDarkColor = new THREE.Color(0x102818);
        this.inactiveRimColor = new THREE.Color(0x52c478);
        this.disabledGrayColor = new THREE.Color(SCENE_CONFIG.bandLabelDefaults.disabledTextColor);
        this.disabledOutlineColor = new THREE.Color(0x16181d);

        this.currentTextColor = new THREE.Color();
        this.currentOutlineColor = new THREE.Color();
        this.darkOutlineTarget = new THREE.Color(0x090b0e);
        this.lightOutlineTarget = new THREE.Color(0xf8fafc);

        this.buildMesh();
        this.refreshChromaticColors();
        this.updateTransform(null, 0);
    }

    buildMesh() {
        const { glyphTexture, outlineTexture, bloomTexture, aspect } = createBandLabelTextures(
            this.config.text
        );

        this.aspect = aspect;
        this.group = new THREE.Group();
        this.group.name = this.id;

        const planeH = this.config.textSize;
        const planeW = planeH * aspect;

        const bloomGeo = new THREE.PlaneGeometry(planeW * 1.12, planeH * 1.32);
        this.bloomMat = new THREE.MeshBasicMaterial({
            map: bloomTexture,
            color: 0xffffff,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        this.bloomMesh = new THREE.Mesh(bloomGeo, this.bloomMat);
        this.bloomMesh.position.set(0, 0, -0.04);
        this.group.add(this.bloomMesh);

        const outlineGeo = new THREE.PlaneGeometry(planeW, planeH);
        this.outlineMat = new THREE.MeshBasicMaterial({
            map: outlineTexture,
            color: this.inactiveRimColor.clone(),
            transparent: true,
            opacity: 0.78,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        this.outlineMesh = new THREE.Mesh(outlineGeo, this.outlineMat);
        this.outlineMesh.position.set(0, 0, -0.012);
        this.group.add(this.outlineMesh);

        const textGeo = new THREE.PlaneGeometry(planeW, planeH);
        this.textMat = new THREE.MeshBasicMaterial({
            map: glyphTexture,
            color: this.inactiveDarkColor.clone(),
            transparent: true,
            opacity: 0.98,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        this.textMesh = new THREE.Mesh(textGeo, this.textMat);
        this.group.add(this.textMesh);

        const initEuler = new THREE.Euler(
            this.config.initialOrientation.x,
            this.config.initialOrientation.y,
            this.config.initialOrientation.z,
            "XYZ"
        );
        this.qInactive.setFromEuler(initEuler);
        this.group.quaternion.copy(this.qInactive);

        this.parentGroup.add(this.group);
    }

    refreshChromaticColors() {
        const record = this.band.getDataRecord();
        if (!record) return;

        const { darkFill, rimColor } = this.dataEngine.computeInactiveLabelColors(record);
        this.inactiveDarkColor.copy(darkFill);
        this.inactiveRimColor.copy(rimColor);
    }

    rebuildFontTextures() {
        this.setText(this.config.text);
    }

    setText(newText) {
        this.config.text = newText;
        const { glyphTexture, outlineTexture, bloomTexture } = createBandLabelTextures(newText);
        this.textMat.map.dispose();
        this.textMat.map = glyphTexture;
        this.outlineMat.map.dispose();
        this.outlineMat.map = outlineTexture;
        this.bloomMat.map.dispose();
        this.bloomMat.map = bloomTexture;
    }

    updateTransform(camera, dt) {
        const band = this.band;
        const record = band.getDataRecord();
        const isHorizontal = band.config.orientation === "horizontal";
        const isActiveOrSelected = (band.isHovered || band.isSelected) && band.isFilterEnabled;

        if (isActiveOrSelected) {
            const inRate = 1 / Math.max(0.05, this.config.orientationInDuration);
            this.orientationProgress = Math.min(1.0, this.orientationProgress + dt * inRate);
        } else {
            const outRate = 1 / Math.max(0.08, this.config.orientationOutDuration);
            this.orientationProgress = Math.max(0.0, this.orientationProgress - dt * outRate);
        }

        const p = this.orientationProgress;
        const orientationBlend = isActiveOrSelected
            ? (1 - Math.pow(1 - p, 2.6))
            : (p * p * (3 - 2 * p));

        const targetScale = THREE.MathUtils.lerp(1.0, this.config.hoverScale, orientationBlend);
        this.currentScale = THREE.MathUtils.lerp(
            this.currentScale,
            targetScale,
            dt > 0 ? (1 - Math.exp(-14 * dt)) : 1
        );
        this.group.scale.setScalar(this.currentScale);

        const sampleCoord = isHorizontal ? this.config.position.x : this.config.position.z;
        const { elevationAtPoint, lateralAtPoint } = band.getDisplacementAtCoordinate(sampleCoord);

        // Asegurar que la etiqueta en reposo quede por encima de la altura propia de la banda
        // y de cualquier banda perpendicular más alta que cruce en la posición del texto
        let localSurfaceHeight = band.config.thickness;
        if (band.perpendicularBands && band.perpendicularBands.length > 0) {
            for (let i = 0; i < band.perpendicularBands.length; i++) {
                const perp = band.perpendicularBands[i];
                if (!band.doesPerpendicularBandIntersect(perp)) continue;
                const perpCoord = isHorizontal ? perp.config.position.x : perp.config.position.z;
                if (Math.abs(sampleCoord - perpCoord) <= (perp.config.width * 0.85 + this.config.textSize * 0.9)) {
                    const perpSampleCoord = isHorizontal ? this.config.position.z : this.config.position.x;
                    const perpWaveDisp = perp.getDisplacementAtCoordinate(perpSampleCoord).elevationAtPoint;
                    localSurfaceHeight = Math.max(localSurfaceHeight, perp.config.thickness + Math.max(0, perpWaveDisp - elevationAtPoint));
                }
            }
        }

        const baseTopY = localSurfaceHeight + this.config.separation;
        const restY = Math.max(baseTopY, this.config.initialHeight);
        const extraHoverY = this.config.hoverHeight * orientationBlend;

        const worldX = isHorizontal
            ? this.config.position.x
            : this.config.position.x + lateralAtPoint;

        const worldZ = isHorizontal
            ? this.config.position.z + lateralAtPoint
            : this.config.position.z;

        const worldY = restY + elevationAtPoint + extraHoverY;
        this.group.position.set(worldX, worldY, worldZ);

        const initEuler = new THREE.Euler(
            this.config.initialOrientation.x,
            this.config.initialOrientation.y,
            this.config.initialOrientation.z,
            "XYZ"
        );
        this.qInactive.setFromEuler(initEuler);

        if (camera) {
            this.lookMatrix.lookAt(camera.position, this.group.position, this.upVector);
            this.qActive.setFromRotationMatrix(this.lookMatrix);
            if (this.qInactive.dot(this.qActive) < 0) {
                this.qActive.x = -this.qActive.x;
                this.qActive.y = -this.qActive.y;
                this.qActive.z = -this.qActive.z;
                this.qActive.w = -this.qActive.w;
            }
        } else {
            this.qActive.copy(this.qInactive);
        }

        this.group.quaternion.copy(this.qInactive).slerp(this.qActive, orientationBlend);

        if (record) {
            const visBlend = band.filterVisibility;

            const elevRatio = THREE.MathUtils.clamp(
                band.currentElevation / Math.max(0.01, band.config.maxElevation),
                0,
                1
            );

            const { activeTextColor, glowColor, contrastNeedFactor } =
                this.dataEngine.computeActiveDynamicContrast(
                    record,
                    camera,
                    this.group.position,
                    elevRatio
                );

            this.currentTextColor.copy(this.inactiveDarkColor).lerp(activeTextColor, orientationBlend);
            this.currentTextColor.lerp(this.disabledGrayColor, 1.0 - visBlend);
            this.textMat.color.copy(this.currentTextColor);

            const activeOutlineTarget = activeTextColor.r > 0.45
                ? this.darkOutlineTarget
                : this.lightOutlineTarget;
            this.currentOutlineColor.copy(this.inactiveRimColor).lerp(activeOutlineTarget, orientationBlend);
            this.currentOutlineColor.lerp(this.disabledOutlineColor, 1.0 - visBlend);
            this.outlineMat.color.copy(this.currentOutlineColor);
            this.outlineMat.opacity = THREE.MathUtils.lerp(0.45, 0.88, visBlend);

            this.bloomMat.color.copy(glowColor);
            this.bloomMat.opacity =
                this.config.maxBloomIntensity * contrastNeedFactor * orientationBlend * visBlend;
        }
    }
}

// ==========================================================
// 7. COMPOSICIÓN DE BANDAS SECUNDARIAS APILADAS (SecondaryBandStack3D)
//    Y CLASE ELASTIC BAND (Altura proporcional, Mezcla y Descomposición en Hover)
// ==========================================================

class SecondaryBandStack3D {
    constructor(band, parentGroup) {
        this.band = band;
        this.parentGroup = parentGroup;

        const record = band.getDataRecord();
        this.distribution = (record && record.secondaryDistribution)
            ? record.secondaryDistribution
            : distributeSecondaryBands(record || { green: 0, yellow: 0, red: 0 });

        this.layers = this.distribution.layers || [];
        this.layerItems = [];

        this.group = new THREE.Group();
        this.group.name = `${band.id}-secondary-stack`;
        this.group.visible = false;
        this.parentGroup.add(this.group);

        this.silhouetteColor = new THREE.Color(SCENE_CONFIG.bandDefaults.silhouetteColor);
        this.whiteReliefColor = new THREE.Color(0xffffff);

        this.buildLayerMeshes();
    }

    buildLayerMeshes() {
        if (this.layers.length === 0) return;

        const { orientation, width, length, position } = this.band.config;
        const isHorizontal = orientation === "horizontal";
        const segments = SCENE_CONFIG.bandDefaults.lengthSegments;
        const secWidth = width * (SCENE_CONFIG.bandDefaults.secondaryWidthRatio || 0.90);

        const sizeX = isHorizontal ? length : secWidth;
        const sizeZ = isHorizontal ? secWidth : length;
        const segX = isHorizontal ? segments : 1;
        const segZ = isHorizontal ? 1 : segments;

        for (let k = 0; k < this.layers.length; k++) {
            const layerDesc = this.layers[k];

            // Geometría unitaria en Y [-0.5, +0.5] para posicionar con precisión caras superior e inferior
            const geometry = new THREE.BoxGeometry(sizeX, 1.0, sizeZ, segX, 1, segZ);
            const posAttr = geometry.attributes.position;
            const restPositions = new Float32Array(posAttr.array.length);
            restPositions.set(posAttr.array);

            const colorArray = new Float32Array(posAttr.count * 3);
            const baseColor = layerDesc.color.clone();
            const topColor = baseColor.clone().offsetHSL(0, 0.02, 0.06);
            const bottomColor = baseColor.clone().offsetHSL(0, 0.0, -0.04);

            for (let i = 0; i < posAttr.count; i++) {
                const idx3 = i * 3;
                const ry = restPositions[idx3 + 1];
                const vCol = ry >= 0 ? topColor : bottomColor;
                colorArray[idx3] = vCol.r;
                colorArray[idx3 + 1] = vCol.g;
                colorArray[idx3 + 2] = vCol.b;
            }

            geometry.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));

            const material = new THREE.MeshStandardMaterial({
                vertexColors: true,
                roughness: 0.30,
                metalness: 0.08,
                emissive: baseColor.clone(),
                emissiveIntensity: 0.16,
                transparent: true,
                opacity: 0.0
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.name = `${this.band.id}-sec-layer-${k + 1}-${layerDesc.categoryKey}`;
            mesh.position.set(position.x, position.y, position.z);
            mesh.castShadow = false;
            mesh.receiveShadow = true;

            // Desactivar raycasting en bandas secundarias para que jamás interfieran con hover/click/selección
            mesh.raycast = () => {};

            this.group.add(mesh);
            this.layerItems.push({
                index: k,
                layerDesc,
                geometry,
                restPositions,
                baseColor,
                topColor,
                bottomColor,
                material,
                mesh
            });
        }
    }

    update() {
        const K = this.layerItems.length;
        if (K === 0) return;

        const maxElev = Math.max(0.01, this.band.config.maxElevation);
        const elevRatio = THREE.MathUtils.clamp(this.band.currentElevation / maxElev, 0, 1);
        const visBlend = this.band.filterVisibility;

        if (this.band.currentElevation <= 0.012 || visBlend <= 0.01 || this.band.state === "IDLE") {
            if (this.group.visible) {
                this.group.visible = false;
            }
            return;
        }

        this.group.visible = true;

        const { orientation, length, layerOffset = 0 } = this.band.config;
        const isHorizontal = orientation === "horizontal";
        const halfLen = length * 0.5;
        const floorY = (SCENE_CONFIG.bandDefaults.secondaryFloorClearance || 0.16) + layerOffset;

        const maxThick = SCENE_CONFIG.bandDefaults.secondaryThicknessMax || 0.20;
        const minThick = SCENE_CONFIG.bandDefaults.secondaryThicknessMin || 0.13;
        const slotFillRatio = SCENE_CONFIG.bandDefaults.secondarySlotFillRatio || 0.35;
        const topMarginRatio = SCENE_CONFIG.bandDefaults.secondaryTopMarginRatio || 0.085;
        const bottomMarginRatio = SCENE_CONFIG.bandDefaults.secondaryBottomMarginRatio || 0.070;
        const idealThickness = THREE.MathUtils.lerp(maxThick, minThick, Math.max(0, K - 1) / 8);

        const pulseWave = Math.sin(this.band.continuousGlowPhase) * 0.5 + 0.5;
        const emissiveBoost =
            (0.09 + 0.07 * this.band.hoverVisualBlend + 0.06 * this.band.continuousGlowBlend * pulseWave) *
            visBlend;

        for (let k = 0; k < K; k++) {
            const item = this.layerItems[k];
            // Distribución uniforme con mayor separación vertical entre la base y la cima de la montaña
            // k=0 es la capa superior (bajo la banda principal) y k=K-1 la capa inferior (cerca de la superficie)
            const normalizedLayerOrder = K === 1 ? 0.5 : (K - 1 - k) / (K - 1);

            // Despliegue y retracción progresiva en cascada suave
            const staggerDelay = (k / Math.max(1, K)) * 0.16;
            const rawLayerT = THREE.MathUtils.clamp(
                (elevRatio - staggerDelay * 0.36) / Math.max(0.01, 1 - staggerDelay * 0.36),
                0,
                1
            );
            const layerDeploy = rawLayerT * rawLayerT * (3 - 2 * rawLayerT);

            const opacityEnvelope = THREE.MathUtils.smoothstep(elevRatio, 0.02, 0.24);
            item.material.opacity = THREE.MathUtils.clamp(opacityEnvelope * layerDeploy * visBlend * 0.96, 0, 0.96);
            item.material.emissiveIntensity = emissiveBoost;

            // Ligero escalonamiento transversal tipo relieve de montaña (capas inferiores ligeramente más anchas que las superiores)
            const terraceWidthScale = THREE.MathUtils.lerp(1.03, 0.91, normalizedLayerOrder);

            const posAttr = item.geometry.attributes.position;
            const arr = posAttr.array;
            const rest = item.restPositions;

            for (let i = 0; i < arr.length; i += 3) {
                const rx = rest[i];
                const ry = rest[i + 1];
                const rz = rest[i + 2];

                const uCoord = isHorizontal ? rx : rz;
                const s = THREE.MathUtils.clamp((uCoord + halfLen) / length, 0, 1);
                const archProfile = this.band.computeArchProfileAtNormalizedS(s);
                const waveDy = this.band.computeWaveDisplacementAtNormalizedS(s);
                const microHorizLat = this.band.computeHorizontalMicroOscillationAtNormalizedS(s);

                // Límite inferior de la banda principal elevada en la coordenada longitudinal s
                const principalUndersideY = layerOffset + this.band.currentElevation * archProfile + waveDy * 0.55;
                const availSpan = Math.max(0, principalUndersideY - floorY);

                // Márgenes superior e inferior ampliados y distribución con espacio vertical despejado entre capas
                const bottomMargin = availSpan * bottomMarginRatio;
                const topMargin = availSpan * topMarginRatio;
                const usableSpan = Math.max(0, availSpan - bottomMargin - topMargin);
                const slotStep = K > 1 ? (usableSpan / (K - 1)) : usableSpan;

                const deployedCenterY = floorY + bottomMargin + normalizedLayerOrder * usableSpan;
                const collapsedOriginY = Math.max(floorY, principalUndersideY - 0.018 * (k + 1));
                const centerY = THREE.MathUtils.lerp(collapsedOriginY, deployedCenterY, layerDeploy);

                // Grosor local acotado a <= 35% del paso entre bandas para garantizar amplia separación vertical sin solapamiento
                const flankTaper = THREE.MathUtils.smoothstep(archProfile, 0.015, 0.14);
                const maxAllowedByStep = K > 1 ? (slotStep * slotFillRatio) : (usableSpan * 0.42);
                const localThickness = Math.min(idealThickness, maxAllowedByStep) * layerDeploy * flankTaper;
                const halfLocalThick = localThickness * 0.5;
                const vy = Math.max(
                    floorY * 0.70,
                    centerY + (ry >= 0 ? halfLocalThick : -halfLocalThick)
                );

                // Alineación solidaria con la deformación lateral y micro-oscilación horizontal de la banda principal
                const dLat = this.band.currentLateral * archProfile + microHorizLat * 0.65;

                arr[i] = isHorizontal ? rx : (rx * terraceWidthScale) + dLat;
                arr[i + 1] = vy;
                arr[i + 2] = isHorizontal ? (rz * terraceWidthScale) + dLat : rz;
            }

            posAttr.needsUpdate = true;
            item.geometry.computeVertexNormals();
        }
    }

    reset() {
        this.group.visible = false;
        for (let k = 0; k < this.layerItems.length; k++) {
            this.layerItems[k].material.opacity = 0.0;
        }
    }
}

/**
 * Estela doble translúcida vinculada al movimiento real de las bandas con predominancia roja (Secciones 3.5 a 3.8).
 * - Genera dos siluetas independientes y altamente translúcidas con tonos ligeramente más claros que el rojo de la banda.
 * - Primera estela: más cercana a la banda principal, ligeramente más visible y con retraso temporal menor.
 * - Segunda estela: más alejada de la banda y de la primera estela, más translúcida y con mayor retraso/persistencia visual.
 * - No interfiere jamás con el hitbox ni con el raycasting (mesh.raycast = () => {}).
 */
class RedBandDualTrail3D {
    constructor(band, parentGroup) {
        this.band = band;
        this.parentGroup = parentGroup;
        this.isEnabled = Boolean(band.waveParams && band.waveParams.hasRedDualTrails);
        this.trailItems = [];

        if (!this.isEnabled) return;

        this.group = new THREE.Group();
        this.group.name = `${band.id}-red-dual-trails`;
        this.parentGroup.add(this.group);

        this.buildTrailMeshes();
    }

    buildTrailMeshes() {
        const record = this.band.getDataRecord();
        const baseColor = (record && record.visualColor)
            ? record.visualColor.clone()
            : getBaseCategoryReferenceColor("red");

        const trailsCfg = (SCENE_CONFIG.bandDefaults.waveAnimation &&
            SCENE_CONFIG.bandDefaults.waveAnimation.redDualTrails) || {};

        const trailSpecs = [
            {
                key: "trail-1",
                cfg: trailsCfg.trail1 || {
                    timeDelay: 0.19,
                    phaseSpeedScale: 0.56,
                    trajectoryGain: 0.72,
                    minVerticalLift: 0.08,
                    maxVerticalLift: 0.19,
                    lateralSpread: 0.055,
                    widthScale: 1.03,
                    thicknessScale: 0.86,
                    lightnessOffset: 0.11,
                    saturationOffset: -0.04,
                    minOpacity: 0.15,
                    maxOpacity: 0.26,
                    lerpRate: 5.2,
                    vertexFollowRate: 4.6
                }
            },
            {
                key: "trail-2",
                cfg: trailsCfg.trail2 || {
                    timeDelay: 0.40,
                    phaseSpeedScale: 0.42,
                    trajectoryGain: 1.15,
                    minVerticalLift: 0.16,
                    maxVerticalLift: 0.34,
                    lateralSpread: -0.095,
                    widthScale: 1.06,
                    thicknessScale: 0.74,
                    lightnessOffset: 0.19,
                    saturationOffset: -0.08,
                    minOpacity: 0.075,
                    maxOpacity: 0.14,
                    lerpRate: 2.9,
                    vertexFollowRate: 2.6
                }
            }
        ];

        const { orientation, width, thickness, length, position, layerOffset = 0 } = this.band.config;
        const isHorizontal = orientation === "horizontal";
        const segments = SCENE_CONFIG.bandDefaults.lengthSegments;

        trailSpecs.forEach((spec, idx) => {
            const c = spec.cfg;
            const trailWidth = width * (c.widthScale || 1.03);
            const trailThickness = Math.max(0.12, thickness * (c.thicknessScale || 0.82));

            const sizeX = isHorizontal ? length : trailWidth;
            const sizeY = trailThickness;
            const sizeZ = isHorizontal ? trailWidth : length;
            const segX = isHorizontal ? segments : 1;
            const segZ = isHorizontal ? 1 : segments;

            const geometry = new THREE.BoxGeometry(sizeX, sizeY, sizeZ, segX, 1, segZ);
            geometry.translate(0, sizeY * 0.5 + layerOffset, 0);

            const posAttr = geometry.attributes.position;
            const restPositions = new Float32Array(posAttr.array.length);
            restPositions.set(posAttr.array);

            const smoothedPositions = new Float32Array(posAttr.array.length);
            smoothedPositions.set(posAttr.array);

            const trailColor = baseColor.clone().offsetHSL(
                0,
                c.saturationOffset !== undefined ? c.saturationOffset : -0.05,
                c.lightnessOffset !== undefined ? c.lightnessOffset : 0.12
            );

            const material = new THREE.MeshBasicMaterial({
                color: trailColor,
                transparent: true,
                opacity: c.minOpacity || 0.12,
                depthWrite: false,
                side: THREE.DoubleSide,
                polygonOffset: true,
                polygonOffsetFactor: -(idx + 1),
                polygonOffsetUnits: -(idx + 1)
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.name = `${this.band.id}-${spec.key}`;
            mesh.position.set(position.x, position.y, position.z);
            mesh.renderOrder = 2 + idx;
            mesh.raycast = () => {};

            this.group.add(mesh);

            this.trailItems.push({
                index: idx,
                cfg: c,
                geometry,
                restPositions,
                smoothedPositions,
                material,
                mesh,
                trailWaveClock: 0.0,
                laggedElevation: 0.0,
                laggedLateral: 0.0,
                laggedContactNormU: 0.5
            });
        });
    }

    update(dt) {
        if (!this.isEnabled || this.trailItems.length === 0) return;

        const visBlend = this.band.filterVisibility;
        if (visBlend <= 0.01) {
            this.group.visible = false;
            return;
        }
        this.group.visible = true;

        const { orientation, length, thickness, layerOffset = 0 } = this.band.config;
        const isHorizontal = orientation === "horizontal";
        const halfLen = length * 0.5;
        const wp = this.band.waveParams;
        const normIntensity = wp ? wp.normalizedDominantCount : 0.5;
        const maxElev = Math.max(0.01, this.band.config.maxElevation);
        const crestVolumeFactor = SCENE_CONFIG.bandDefaults.mountainCrestVolumeBoost || 0.30;

        for (let tIdx = 0; tIdx < this.trailItems.length; tIdx++) {
            const item = this.trailItems[tIdx];
            const c = item.cfg;

            // Reloj interno suavizado para que las siluetas acompañen el movimiento a menor velocidad (Sección 1)
            const phaseScale = c.phaseSpeedScale !== undefined ? c.phaseSpeedScale : 0.50;
            item.trailWaveClock += dt * phaseScale;

            // Retraso exponencial más pausado sobre la elevación y deformación lateral de la banda
            const lagBlend = dt > 0 ? (1 - Math.exp(-(c.lerpRate || 4.0) * dt)) : 1.0;
            const vertexFollowBlend = dt > 0 ? (1 - Math.exp(-(c.vertexFollowRate || 3.5) * dt)) : 1.0;

            item.laggedElevation = THREE.MathUtils.lerp(item.laggedElevation, this.band.currentElevation, lagBlend);
            item.laggedLateral = THREE.MathUtils.lerp(item.laggedLateral, this.band.currentLateral, lagBlend);
            item.laggedContactNormU = THREE.MathUtils.lerp(item.laggedContactNormU, this.band.contactNormU, lagBlend);

            const delayedTime = item.trailWaveClock - (c.timeDelay || 0.22);
            const refTime = item.trailWaveClock;

            const isTrailElevated = item.laggedElevation > 0.001 || Math.abs(item.laggedLateral) > 0.001;
            const trailElevRatio = THREE.MathUtils.clamp(item.laggedElevation / maxElev, 0, 1);

            const posAttr = item.geometry.attributes.position;
            const arr = posAttr.array;
            const rest = item.restPositions;
            const smoothed = item.smoothedPositions;

            let motionEnergyAcc = 0.0;
            let sampleCount = 0;

            for (let i = 0; i < arr.length; i += 3) {
                const rx = rest[i];
                const ry = rest[i + 1];
                const rz = rest[i + 2];

                const uCoord = isHorizontal ? rx : rz;
                const s = THREE.MathUtils.clamp((uCoord + halfLen) / length, 0, 1);
                const sinEnvelope = Math.sin(Math.PI * s);

                // Evaluar el estado de la estela con fase desacelerada y retraso temporal (t - tau)
                const waveRef = this.band.computeWaveDisplacementAtNormalizedS(s, refTime);
                const waveDelayed = this.band.computeWaveDisplacementAtNormalizedS(s, delayedTime);
                const microLatRef = this.band.computeHorizontalMicroOscillationAtNormalizedS(s, refTime);
                const microLatDelayed = this.band.computeHorizontalMicroOscillationAtNormalizedS(s, delayedTime);

                const deltaWave = waveDelayed - waveRef;
                const deltaMicroLat = microLatDelayed - microLatRef;

                const verticalLift = THREE.MathUtils.lerp(c.minVerticalLift || 0.08, c.maxVerticalLift || 0.20, normIntensity);
                const trailDyOffset = deltaWave * (c.trajectoryGain || 0.8) + verticalLift * (0.45 + 0.55 * sinEnvelope);
                const trailLatOffset =
                    deltaMicroLat * ((c.trajectoryGain || 0.8) * 1.15) +
                    microLatDelayed * (0.45 + 0.28 * (tIdx + 1)) +
                    (c.lateralSpread || 0.06) * (0.35 + 0.65 * normIntensity) * Math.sin(Math.PI * s + delayedTime * 1.35);

                const archProfile = isTrailElevated
                    ? this.band.computeArchProfileAtNormalizedS(s, item.laggedContactNormU)
                    : 0.0;

                const isTopVertex = (ry - layerOffset) > thickness * 0.4;
                const mountainCrestRelief = (isTrailElevated && isTopVertex)
                    ? thickness * crestVolumeFactor * trailElevRatio * archProfile
                    : 0.0;

                const targetDy = item.laggedElevation * archProfile + mountainCrestRelief + waveDelayed + trailDyOffset;
                const targetDLat = item.laggedLateral * archProfile + microLatDelayed + trailLatOffset;

                const targetX = isHorizontal ? rx : rx + targetDLat;
                const targetY = ry + targetDy;
                const targetZ = isHorizontal ? rz + targetDLat : rz;

                // Interpolación suave por vértice para eliminar movimientos bruscos y lograr un rastro fluido y controlado
                smoothed[i] = THREE.MathUtils.lerp(smoothed[i], targetX, vertexFollowBlend);
                smoothed[i + 1] = THREE.MathUtils.lerp(smoothed[i + 1], targetY, vertexFollowBlend);
                smoothed[i + 2] = THREE.MathUtils.lerp(smoothed[i + 2], targetZ, vertexFollowBlend);

                arr[i] = smoothed[i];
                arr[i + 1] = smoothed[i + 1];
                arr[i + 2] = smoothed[i + 2];

                if ((i % 12) === 0) {
                    motionEnergyAcc += Math.abs(deltaWave) + Math.abs(deltaMicroLat) * 1.8;
                    sampleCount++;
                }
            }

            posAttr.needsUpdate = true;

            const avgMotionEnergy = sampleCount > 0 ? (motionEnergyAcc / sampleCount) : 0.0;
            const dynamicBoost = THREE.MathUtils.clamp(normIntensity * 0.65 + avgMotionEnergy * 1.8, 0, 1);
            const targetOpacity = THREE.MathUtils.lerp(c.minOpacity || 0.075, c.maxOpacity || 0.25, dynamicBoost) * visBlend;
            item.material.opacity = THREE.MathUtils.lerp(item.material.opacity, targetOpacity, 0.14);
        }
    }

    reset() {
        if (!this.isEnabled) return;
        for (let i = 0; i < this.trailItems.length; i++) {
            const item = this.trailItems[i];
            item.laggedElevation = 0.0;
            item.laggedLateral = 0.0;
            item.laggedContactNormU = 0.5;
            item.smoothedPositions.set(item.restPositions);
            item.geometry.attributes.position.array.set(item.restPositions);
            item.geometry.attributes.position.needsUpdate = true;
        }
    }
}

class ElasticBand {
    constructor(config, parentGroup, dataEngine) {
        this.config = config;
        this.id = config.id;
        this.name = config.name;
        this.parentGroup = parentGroup;
        this.dataEngine = dataEngine;
        this.label = null;
        this.perpendicularBands = [];

        // Sincronizar automáticamente altura física en reposo, elevación de hover y parámetros ondulatorios con los datos reales
        const record = this.getDataRecord();
        if (record) {
            if (typeof record.principalHeight === "number") {
                this.config.thickness = record.principalHeight;
            }
            if (typeof record.hoverElevation === "number") {
                this.config.maxElevation = record.hoverElevation;
            }
        }

        this.waveParams = (record && record.waveParameters)
            ? record.waveParameters
            : computeBandWaveParameters(record || { green: 0, yellow: 0, red: 0 }, null, this.config);
        this.waveTime = 0.0;

        this.state = "IDLE";
        this.isHovered = false;
        this.isSelected = false;
        this.returnElapsed = 0;

        this.isFilterEnabled = true;
        this.filterVisibility = 1.0;
        this.fadeInGlowPulse = 0.0;

        this.hoverVisualBlend = 0.0;

        this.clickFlashActive = false;
        this.clickFlashProgress = 0.0;
        this.continuousGlowPhase = 0.0;
        this.continuousGlowBlend = 0.0;

        // Progreso [0..1] del destello de vidrio global al finalizar transición entre modelos (Sección 4)
        this.globalSurfaceSweepActive = false;
        this.globalSurfaceSweepProgress = 0.0;

        this.currentElevation = 0;
        this.currentLateral = 0;
        this.targetLateral = 0;
        this.returnStartElevation = 0;
        this.returnStartLateral = 0;

        this.contactNormU = 0.5;
        this.targetNormU = 0.5;
        this.initialContactTransverse = null;

        this.silhouetteColor = new THREE.Color(SCENE_CONFIG.bandDefaults.silhouetteColor);
        this.whiteReliefColor = new THREE.Color(0xffffff);

        this.buildGeometry();
        this.secondaryStack = new SecondaryBandStack3D(this, this.parentGroup);
        this.redDualTrail = new RedBandDualTrail3D(this, this.parentGroup);
    }

    getDataRecord() {
        return this.dataEngine.getRecord(this.id);
    }

    setPerpendicularBands(perpBands) {
        this.perpendicularBands = perpBands;
        this.applyVertexChromaticProfile();
        if (this.label) {
            this.label.updateTransform(null, 0);
        }
    }

    setFilterEnabled(enabled) {
        if (this.isFilterEnabled === enabled) return;
        this.isFilterEnabled = enabled;

        if (enabled) {
            this.fadeInGlowPulse = 1.0;
        } else {
            if (this.isHovered) {
                this.onCursorLeave();
            }
            if (this.isSelected) {
                this.setSelected(false);
            }
        }
    }

    setSelected(selected) {
        if (selected) {
            this.isSelected = true;
            this.state = "HOVERED";
            this.clickFlashActive = true;
            this.clickFlashProgress = 0.0;
        } else {
            const wasSelected = this.isSelected;
            this.isSelected = false;
            this.clickFlashActive = false;
            if (wasSelected && !this.isHovered) {
                this.startReturnAnimation();
            }
        }
    }

    triggerGlobalSurfaceSweep() {
        this.globalSurfaceSweepActive = true;
        this.globalSurfaceSweepProgress = 0.0;
    }

    startReturnAnimation() {
        this.initialContactTransverse = null;
        this.targetLateral = 0;

        if (this.currentElevation <= 0.001 && Math.abs(this.currentLateral) <= 0.001) {
            this.resetToRest();
            return;
        }

        this.state = "RETURNING";
        this.returnElapsed = 0;
        this.returnStartElevation = this.currentElevation;
        this.returnStartLateral = this.currentLateral;
    }

    buildGeometry() {
        const {
            orientation,
            width,
            thickness,
            length,
            position,
            layerOffset = 0
        } = this.config;

        const segments = SCENE_CONFIG.bandDefaults.lengthSegments;
        const isHorizontal = orientation === "horizontal";

        const sizeX = isHorizontal ? length : width;
        const sizeY = thickness;
        const sizeZ = isHorizontal ? width : length;
        const segX = isHorizontal ? segments : 1;
        const segZ = isHorizontal ? 1 : segments;

        this.geometry = new THREE.BoxGeometry(sizeX, sizeY, sizeZ, segX, 1, segZ);
        this.geometry.translate(0, sizeY * 0.5 + layerOffset, 0);

        const posAttr = this.geometry.attributes.position;
        this.restPositions = new Float32Array(posAttr.array.length);
        this.restPositions.set(posAttr.array);

        const colorArray = new Float32Array(posAttr.count * 3);
        this.geometry.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));

        this.material = new THREE.MeshStandardMaterial({
            vertexColors: true,
            roughness: 0.34,
            metalness: 0.10,
            emissive: new THREE.Color(0x000000),
            emissiveIntensity: 0.0
        });

        this.mesh = new THREE.Mesh(this.geometry, this.material);
        this.mesh.name = this.id;
        this.mesh.position.set(position.x, position.y, position.z);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;
        this.mesh.userData.band = this;

        const auraW = isHorizontal ? length * 1.02 : width * 2.45;
        const auraD = isHorizontal ? width * 2.45 : length * 1.02;
        const auraSegX = isHorizontal ? segments : 1;
        const auraSegZ = isHorizontal ? 1 : segments;

        this.auraGeo = new THREE.PlaneGeometry(auraW, auraD, auraSegX, auraSegZ);
        this.auraGeo.rotateX(-Math.PI * 0.5);
        this.auraGeo.translate(0, 0.03 + layerOffset, 0);

        const auraPos = this.auraGeo.attributes.position;
        this.auraRestPositions = new Float32Array(auraPos.array.length);
        this.auraRestPositions.set(auraPos.array);

        this.auraMat = new THREE.MeshBasicMaterial({
            map: SHARED_BAND_AURA_TEXTURE,
            color: 0xffffff,
            transparent: true,
            opacity: 0.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });

        this.auraMesh = new THREE.Mesh(this.auraGeo, this.auraMat);
        this.auraMesh.position.set(position.x, position.y, position.z);

        const hitWidth = width * SCENE_CONFIG.bandDefaults.hitboxWidthRatio;
        const hitSizeX = isHorizontal ? length : hitWidth;
        const hitSizeZ = isHorizontal ? hitWidth : length;
        const waveColliderExtra = (this.waveParams && this.waveParams.maxDisplacement)
            ? this.waveParams.maxDisplacement
            : 0.45;
        const hitSizeY = sizeY * 1.18 + waveColliderExtra;

        const restColliderGeo = new THREE.BoxGeometry(hitSizeX, hitSizeY, hitSizeZ);
        restColliderGeo.translate(0, hitSizeY * 0.5 + layerOffset, 0);
        this.restColliderMesh = new THREE.Mesh(
            restColliderGeo,
            new THREE.MeshBasicMaterial({ visible: false })
        );
        this.restColliderMesh.position.set(position.x, position.y, position.z);
        this.restColliderMesh.userData.band = this;

        // 1.2 y 1.3. Hitbox volumétrico dinámico unificado que envuelve la banda principal,
        // todo el espacio de sus bandas secundarias y los huecos verticales entre ellas
        const hitboxSegments = SCENE_CONFIG.bandDefaults.hitboxSegments || 36;
        const hitSegX = isHorizontal ? hitboxSegments : 1;
        const hitSegZ = isHorizontal ? 1 : hitboxSegments;

        this.volumeHitboxGeo = new THREE.BoxGeometry(hitSizeX, 1.0, hitSizeZ, hitSegX, 1, hitSegZ);
        const volPosAttr = this.volumeHitboxGeo.attributes.position;
        this.volumeHitboxRestPositions = new Float32Array(volPosAttr.array.length);
        this.volumeHitboxRestPositions.set(volPosAttr.array);

        this.volumeHitboxMesh = new THREE.Mesh(
            this.volumeHitboxGeo,
            new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
        );
        this.volumeHitboxMesh.name = `${this.id}-volume-hitbox`;
        this.volumeHitboxMesh.position.set(position.x, position.y, position.z);
        this.volumeHitboxMesh.userData.band = this;
        this.volumeHitboxMesh.userData.isVolumeHitbox = true;

        this.parentGroup.add(this.auraMesh);
        this.parentGroup.add(this.mesh);
        this.parentGroup.add(this.restColliderMesh);
        this.parentGroup.add(this.volumeHitboxMesh);

        this.updateVolumeHitbox();
        this.applyVertexChromaticProfile();
    }

    // Comprueba si una banda perpendicular realmente cruza este tramo geométrico
    doesPerpendicularBandIntersect(perpBand) {
        const isHorizontal = this.config.orientation === "horizontal";
        const myMinU = (isHorizontal ? this.config.position.x : this.config.position.z) - this.config.length * 0.5;
        const myMaxU = (isHorizontal ? this.config.position.x : this.config.position.z) + this.config.length * 0.5;
        const perpU = isHorizontal ? perpBand.config.position.x : perpBand.config.position.z;

        if (perpU < myMinU - perpBand.config.width * 0.6 || perpU > myMaxU + perpBand.config.width * 0.6) {
            return false;
        }

        const perpMinV = (isHorizontal ? perpBand.config.position.z : perpBand.config.position.x) - perpBand.config.length * 0.5;
        const perpMaxV = (isHorizontal ? perpBand.config.position.z : perpBand.config.position.x) + perpBand.config.length * 0.5;
        const myV = isHorizontal ? this.config.position.z : this.config.position.x;

        return (myV >= perpMinV - this.config.width * 0.6 && myV <= perpMaxV + this.config.width * 0.6);
    }

    applyVertexChromaticProfile() {
        const record = this.getDataRecord();
        if (!record) return;

        const posAttr = this.geometry.attributes.position;
        const colorAttr = this.geometry.attributes.color;
        const rest = this.restPositions;

        const { orientation, width, thickness, length, position } = this.config;
        const isHorizontal = orientation === "horizontal";
        const halfLen = length * 0.5;
        const myVis = this.filterVisibility;

        // Precalcular cruces reales con bandas perpendiculares
        const crossings = [];
        for (let k = 0; k < this.perpendicularBands.length; k++) {
            const perpBand = this.perpendicularBands[k];
            if (!this.doesPerpendicularBandIntersect(perpBand)) continue;

            const perpRecord = perpBand.getDataRecord();
            const worldCoord = isHorizontal ? perpBand.config.position.x : perpBand.config.position.z;
            const localCoord = worldCoord - (isHorizontal ? position.x : position.z);
            const halfCrossW = Math.max(width, perpBand.config.width) * 0.56;

            const interColor = isHorizontal
                ? this.dataEngine.computeIntersectionColor(record, perpRecord)
                : this.dataEngine.computeIntersectionColor(perpRecord, record);

            crossings.push({
                localCoord,
                halfCrossW,
                interColor,
                perpColor: perpRecord.visualColor,
                perpVis: perpBand.filterVisibility
            });
        }

        const baseColor = record.visualColor;
        const tempColor = new THREE.Color();
        const crossTargetColor = new THREE.Color();

        const selGlowCfg = SCENE_CONFIG.bandDefaults.selectionGlow || {};
        const pulseWave = Math.sin(this.continuousGlowPhase) * 0.5 + 0.5;
        const continuousBoost = this.continuousGlowBlend * (
            (selGlowCfg.hslLightnessBase !== undefined ? selGlowCfg.hslLightnessBase : 0.015) +
            (selGlowCfg.hslLightnessPulse !== undefined ? selGlowCfg.hslLightnessPulse : 0.038) * pulseWave
        );
        const continuousSatBoost = (selGlowCfg.hslSaturationBoost !== undefined ? selGlowCfg.hslSaturationBoost : 0.025) * this.continuousGlowBlend;
        const clickFlashMax = selGlowCfg.clickFlashMaxOpacity !== undefined ? selGlowCfg.clickFlashMaxOpacity : 0.56;

        for (let i = 0; i < posAttr.count; i++) {
            const idx3 = i * 3;
            const rx = rest[idx3];
            const ry = rest[idx3 + 1];
            const rz = rest[idx3 + 2];

            const uCoord = isHorizontal ? rx : rz;
            const vCoord = isHorizontal ? rz : rx;
            const s = THREE.MathUtils.clamp((uCoord + halfLen) / length, 0, 1);

            // Color propio de la banda principal derivado de la mezcla proporcional completa de respuestas
            tempColor.copy(baseColor);

            tempColor.lerp(this.silhouetteColor, 1.0 - myVis);

            // Superposición cromática en cruces reales
            for (let c = 0; c < crossings.length; c++) {
                const cr = crossings[c];
                const dist = Math.abs(uCoord - cr.localCoord);
                if (dist < cr.halfCrossW * 1.32) {
                    const spatialT = 1 - THREE.MathUtils.smoothstep(dist, cr.halfCrossW * 0.52, cr.halfCrossW * 1.32);

                    const bothActive = myVis * cr.perpVis;
                    const onlyPerpActive = (1.0 - myVis) * cr.perpVis;

                    crossTargetColor.copy(tempColor);
                    crossTargetColor.lerp(cr.perpColor, onlyPerpActive);
                    crossTargetColor.lerp(cr.interColor, bothActive);

                    tempColor.lerp(crossTargetColor, spatialT);
                }
            }

            // Relieve blanco en hover (reducido automáticamente durante la selección para preservar el color original)
            if (this.hoverVisualBlend > 0.001 && myVis > 0.05) {
                const isTopFace = ry > thickness * 0.45 ? 1.0 : 0.35;
                const edgeRatio = THREE.MathUtils.clamp(Math.abs(vCoord) / (width * 0.5), 0, 1);
                const whiteReliefFactor =
                    this.hoverVisualBlend *
                    isTopFace *
                    (0.76 - 0.32 * Math.pow(edgeRatio, 1.6));

                tempColor.lerp(this.whiteReliefColor, whiteReliefFactor * myVis);
            }

            // Brillo continuo de selección discreto: conserva fielmente la tonalidad original verde, amarilla o roja
            if (continuousBoost > 0.0005 && myVis > 0.05) {
                tempColor.offsetHSL(0, continuousSatBoost, continuousBoost * myVis);
            }

            // Reflejo especular de luz al seleccionar individualmente la banda (más controlado para no blanquear el tono)
            if (this.clickFlashActive && myVis > 0.05) {
                const sweepCenter = -0.15 + this.clickFlashProgress * 1.30;
                const skewS = s + (vCoord / width) * 0.06;
                const distToBeam = Math.abs(skewS - sweepCenter);
                const mainBeam = Math.exp(-Math.pow(distToBeam / 0.075, 2));
                const secondarySheen = 0.35 * Math.exp(-Math.pow((skewS - (sweepCenter - 0.09)) / 0.04, 2));
                const flashEnvelope = Math.sin(Math.PI * THREE.MathUtils.clamp(this.clickFlashProgress, 0, 1));
                const glassSheen = THREE.MathUtils.clamp(
                    (mainBeam + secondarySheen) * flashEnvelope * clickFlashMax,
                    0,
                    clickFlashMax
                );

                tempColor.lerp(this.whiteReliefColor, glassSheen);
            }

            // Reflejo de luz global sobre toda la superficie al finalizar transición entre modelos (Sección 4)
            if (this.globalSurfaceSweepActive) {
                const worldX = position.x + rx;
                const worldZ = position.z + rz;
                // Onda diagonal normalizada en [0..1] desde esquina superior-izquierda (-X, -Z) a inferior-derecha (+X, +Z)
                const diagNorm = ((worldX / 24.0) + (worldZ / 18.0) + 2.0) * 0.25;
                const sweepCenter = -0.18 + this.globalSurfaceSweepProgress * 1.36;
                const dist = Math.abs(diagNorm - sweepCenter);
                const beam = Math.exp(-Math.pow(dist / 0.085, 2));
                const trail = 0.38 * Math.exp(-Math.pow((diagNorm - (sweepCenter - 0.09)) / 0.045, 2));
                const env = Math.sin(Math.PI * THREE.MathUtils.clamp(this.globalSurfaceSweepProgress, 0, 1));
                const surfaceGlassSheen = THREE.MathUtils.clamp((beam + trail) * env * 0.88, 0, 0.92);

                tempColor.lerp(this.whiteReliefColor, surfaceGlassSheen);
            }

            colorAttr.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
        }

        colorAttr.needsUpdate = true;

        const globalSweepGlow = this.globalSurfaceSweepActive
            ? Math.sin(Math.PI * THREE.MathUtils.clamp(this.globalSurfaceSweepProgress, 0, 1)) * 0.36
            : 0.0;

        const auraBase = selGlowCfg.auraBase !== undefined ? selGlowCfg.auraBase : 0.13;
        const auraPulse = selGlowCfg.auraPulse !== undefined ? selGlowCfg.auraPulse : 0.11;
        const emissiveScale = selGlowCfg.materialEmissiveScale !== undefined ? selGlowCfg.materialEmissiveScale : 0.34;

        const activeAuraStrength = Math.max(
            this.hoverVisualBlend * 0.44,
            this.continuousGlowBlend * (auraBase + auraPulse * pulseWave),
            this.fadeInGlowPulse * 0.42,
            globalSweepGlow
        ) * myVis;

        this.material.emissive.copy(baseColor);
        this.material.emissiveIntensity = activeAuraStrength * emissiveScale;

        this.auraMat.color.copy(baseColor);
        this.auraMat.opacity = activeAuraStrength * 0.52;
    }

    extractLocalCoordinates(worldPoint) {
        const { orientation, length, position } = this.config;
        const isHorizontal = orientation === "horizontal";

        const longCoord = isHorizontal
            ? (worldPoint.x - position.x)
            : (worldPoint.z - position.z);

        const transCoord = isHorizontal
            ? (worldPoint.z - position.z)
            : (worldPoint.x - position.x);

        const normU = THREE.MathUtils.clamp((longCoord / length) + 0.5, 0.18, 0.82);
        return { normU, transCoord, absTransDist: Math.abs(transCoord) };
    }

    /**
     * Perfil longitudinal tipo montaña (Sección 3.3):
     * Combina laderas progresivas ancladas en los extremos con una cima pronunciada
     * que genera un espacio amplio y despejado bajo la banda principal para desplegar las capas secundarias.
     */
    computeArchProfileAtNormalizedS(s, customPeakU = null) {
        const peakU = customPeakU !== null ? customPeakU : this.contactNormU;
        let warpedS;
        if (s <= peakU) {
            warpedS = 0.5 * (s / Math.max(0.001, peakU));
        } else {
            warpedS = 0.5 + 0.5 * ((s - peakU) / Math.max(0.001, 1 - peakU));
        }
        const baseSin = Math.sin(Math.PI * warpedS);
        // Combinación de ladera amplia (exponente 1.28) y cumbre de montaña definida (exponente 2.15)
        return 0.68 * Math.pow(baseSin, 1.28) + 0.32 * Math.pow(baseSin, 2.15);
    }

    /**
     * Calcula el desplazamiento vertical ondulatorio continuo en la coordenada longitudinal normalizada s [0..1] (Sección 3.1 y 3.2):
     * - Rojo: oleaje más intenso, amplio y dinámico.
     * - Amarillo: oleaje moderado y ligeramente más lento.
     * - Verde: oleaje suave, tranquilo y de baja intensidad.
     * Acepta un tiempo opcional customWaveTime para que las estelas evalúen con precisión estados anteriores (t - tau).
     */
    computeWaveDisplacementAtNormalizedS(s, customWaveTime = null) {
        const waveCfg = SCENE_CONFIG.bandDefaults.waveAnimation;
        if (!waveCfg || !waveCfg.enabled || !this.waveParams || this.waveParams.amplitude <= 0) {
            return 0.0;
        }

        const wp = this.waveParams;
        const evalTime = customWaveTime !== null ? customWaveTime : this.waveTime;
        const kSpatial = Math.PI * 2.0 * wp.waveNumber;

        const theta1 = evalTime * wp.speed + wp.phaseOffset + s * kSpatial;
        const theta2 = evalTime * (wp.speed * 1.34) - wp.secondaryPhaseOffset + s * (kSpatial * 1.55);

        const primaryWave = Math.sin(theta1);
        const secondaryWave = Math.sin(theta2);
        const harmonicMix = primaryWave * (1.0 - wp.sharpness * 0.26) + secondaryWave * (wp.sharpness * 0.26);

        const exponent = Math.max(0.54, 1.0 - wp.sharpness * 0.44);
        const shapedWave = Math.sign(harmonicMix) * Math.pow(Math.abs(harmonicMix), exponent);
        const wave01 = THREE.MathUtils.clamp(0.5 * (1.0 + shapedWave), 0, 1);

        // Atenuar ligeramente durante la elevación tipo montaña para mantener limpia la lectura de las bandas secundarias
        const maxElev = Math.max(0.01, this.config.maxElevation);
        const elevRatio = THREE.MathUtils.clamp(this.currentElevation / maxElev, 0, 1);
        const hoverModulation = THREE.MathUtils.lerp(1.0, waveCfg.hoverWaveRetention || 0.38, elevRatio);

        const rawDisp = (wp.minDisplacement + wave01 * wp.amplitude) * hoverModulation * this.filterVisibility;
        return THREE.MathUtils.clamp(rawDisp, wp.minDisplacement, wp.maxDisplacement);
    }

    /**
     * Calcula las micro-oscilaciones horizontales controladas exclusivas para bandas con predominancia roja (Secciones 3.3 y 3.4).
     * Su amplitud y frecuencia escalan con la cantidad de respuestas rojas y pueden evaluarse en un instante anterior (t - tau).
     */
    computeHorizontalMicroOscillationAtNormalizedS(s, customWaveTime = null) {
        if (!this.waveParams || !this.waveParams.horizontalMicroOscillation) return 0.0;
        const micro = this.waveParams.horizontalMicroOscillation;
        if (!micro.enabled || micro.amplitude <= 0) return 0.0;

        const evalTime = customWaveTime !== null ? customWaveTime : this.waveTime;
        const t = evalTime * micro.frequency;
        const kSpatial = Math.PI * 2.0 * micro.spatialWaveNumber;

        const primaryHoriz = Math.sin(t + micro.phaseOffset1 + s * kSpatial);
        const secondaryHoriz = Math.cos(
            t * (micro.secondaryFreqRatio || 1.618) - micro.phaseOffset2 + s * (kSpatial * 1.42)
        );
        const w2 = micro.secondaryAmpRatio || 0.35;
        const combinedHoriz = (1.0 - w2) * primaryHoriz + w2 * secondaryHoriz;

        const maxElev = Math.max(0.01, this.config.maxElevation);
        const elevRatio = THREE.MathUtils.clamp(this.currentElevation / maxElev, 0, 1);
        const hoverModulation = THREE.MathUtils.lerp(1.0, micro.hoverRetention || 0.45, elevRatio);

        return combinedHoriz * micro.amplitude * hoverModulation * this.filterVisibility;
    }

    updateWaveAnimation(dt) {
        const waveCfg = SCENE_CONFIG.bandDefaults.waveAnimation;
        if (!waveCfg || !waveCfg.enabled || !this.waveParams) return false;
        this.waveTime += dt;
        return this.filterVisibility > 0.001 && this.waveParams.amplitude > 0;
    }

    getDisplacementAtCoordinate(longitudinalWorldCoord) {
        const { orientation, length, position } = this.config;
        const centerCoord = orientation === "horizontal" ? position.x : position.z;
        const localU = longitudinalWorldCoord - centerCoord;
        const s = THREE.MathUtils.clamp((localU + length * 0.5) / length, 0, 1);
        const profile = this.computeArchProfileAtNormalizedS(s);
        const waveDy = this.computeWaveDisplacementAtNormalizedS(s);
        const microHorizLat = this.computeHorizontalMicroOscillationAtNormalizedS(s);
        const maxElev = Math.max(0.01, this.config.maxElevation);
        const elevRatio = THREE.MathUtils.clamp(this.currentElevation / maxElev, 0, 1);
        const crestBoost =
            this.config.thickness *
            (SCENE_CONFIG.bandDefaults.mountainCrestVolumeBoost || 0.30) *
            elevRatio *
            profile;

        return {
            elevationAtPoint: this.currentElevation * profile + crestBoost + waveDy,
            lateralAtPoint: this.currentLateral * profile + microHorizLat
        };
    }

    onCursorHover(worldPoint) {
        if (!this.isFilterEnabled) return;

        const { normU, transCoord } = this.extractLocalCoordinates(worldPoint);

        if (!this.isHovered) {
            this.isHovered = true;
            this.state = "HOVERED";
            this.initialContactTransverse = transCoord;
            this.targetNormU = normU;
            if (this.currentElevation < 0.05) {
                this.contactNormU = normU;
            }
        }

        this.updateCursorTracking(worldPoint);
    }

    updateCursorTracking(worldPoint) {
        if (!this.isHovered || !worldPoint) return;

        const { normU, transCoord } = this.extractLocalCoordinates(worldPoint);
        this.targetNormU = normU;

        if (this.initialContactTransverse === null) {
            this.initialContactTransverse = transCoord;
        }

        const rawDelta = transCoord - this.initialContactTransverse;
        const maxLat = this.config.maxLateralOffset;
        const sens = this.config.lateralSensitivity;

        this.targetLateral = maxLat * Math.tanh((rawDelta * sens) / Math.max(0.001, maxLat));
    }

    onCursorLeave() {
        if (!this.isHovered) return;
        this.isHovered = false;
        this.initialContactTransverse = null;
        this.targetLateral = 0;

        if (this.isSelected) {
            this.state = "HOVERED";
            this.targetNormU = 0.5;
            return;
        }

        this.startReturnAnimation();
    }

    update(dt, camera) {
        let needsColorUpdate = false;

        const targetVis = this.isFilterEnabled ? 1.0 : 0.0;
        if (Math.abs(this.filterVisibility - targetVis) > 0.001) {
            const step = dt * SCENE_CONFIG.bandDefaults.filterTransitionSpeed;
            if (this.filterVisibility < targetVis) {
                this.filterVisibility = Math.min(targetVis, this.filterVisibility + step);
            } else {
                this.filterVisibility = Math.max(targetVis, this.filterVisibility - step);
            }
            needsColorUpdate = true;
        }

        if (this.fadeInGlowPulse > 0.001) {
            this.fadeInGlowPulse = Math.max(0, this.fadeInGlowPulse - dt * 1.35);
            needsColorUpdate = true;
        }

        const selGlowCfg = SCENE_CONFIG.bandDefaults.selectionGlow || {};
        let targetHoverVisual = 0.0;
        if (this.isFilterEnabled) {
            if (this.isHovered) {
                targetHoverVisual = this.isSelected
                    ? (selGlowCfg.hoveredSelectedRelief !== undefined ? selGlowCfg.hoveredSelectedRelief : 0.11)
                    : 1.0;
            } else if (this.isSelected) {
                targetHoverVisual = selGlowCfg.idleSelectedRelief !== undefined ? selGlowCfg.idleSelectedRelief : 0.04;
            }
        }
        if (Math.abs(this.hoverVisualBlend - targetHoverVisual) > 0.001) {
            const hLerp = 1 - Math.exp(-11.0 * dt);
            this.hoverVisualBlend = THREE.MathUtils.lerp(
                this.hoverVisualBlend,
                targetHoverVisual,
                hLerp
            );
            if (Math.abs(this.hoverVisualBlend - targetHoverVisual) < 0.002) {
                this.hoverVisualBlend = targetHoverVisual;
            }
            needsColorUpdate = true;
        }

        if (this.clickFlashActive) {
            this.clickFlashProgress += dt * 1.55;
            if (this.clickFlashProgress >= 1.0) {
                this.clickFlashProgress = 1.0;
                this.clickFlashActive = false;
            }
            needsColorUpdate = true;
        }

        if (this.globalSurfaceSweepActive) {
            this.globalSurfaceSweepProgress += dt * 1.25; // ~0.80s de barrido sobre toda la superficie
            if (this.globalSurfaceSweepProgress >= 1.0) {
                this.globalSurfaceSweepProgress = 1.0;
                this.globalSurfaceSweepActive = false;
            }
            needsColorUpdate = true;
        }

        const targetContGlow = (this.isSelected && this.isFilterEnabled) ? 1.0 : 0.0;
        if (this.isSelected || this.continuousGlowBlend > 0.001) {
            this.continuousGlowPhase += dt * 2.4;
            const gLerp = 1 - Math.exp(-5.0 * dt);
            this.continuousGlowBlend = THREE.MathUtils.lerp(
                this.continuousGlowBlend,
                targetContGlow,
                gLerp
            );
            if (!this.isSelected && this.continuousGlowBlend < 0.002) {
                this.continuousGlowBlend = 0.0;
                this.continuousGlowPhase = 0.0;
            }
            needsColorUpdate = true;
        }

        const waveActive = this.updateWaveAnimation(dt);
        let deformedThisFrame = false;

        if (this.state === "HOVERED" || this.isSelected) {
            this.state = "HOVERED";
            const riseBlend = 1 - Math.exp(-this.config.animationSpeed * dt);
            this.currentElevation = THREE.MathUtils.lerp(
                this.currentElevation,
                this.config.maxElevation,
                riseBlend
            );

            const followLerp = 1 - Math.exp(-14.0 * dt);
            this.currentLateral = THREE.MathUtils.lerp(this.currentLateral, this.targetLateral, followLerp);
            this.contactNormU = THREE.MathUtils.lerp(this.contactNormU, this.targetNormU, followLerp);

            this.applyDeformation();
            deformedThisFrame = true;
            needsColorUpdate = true;
        } else if (this.state === "RETURNING") {
            this.returnElapsed += dt;
            const duration = Math.max(0.05, this.config.returnDuration);
            const p = Math.min(this.returnElapsed / duration, 1.0);

            const cosineEase = 0.5 * (1 + Math.cos(Math.PI * p));
            const verticalFactor = cosineEase * Math.pow(1 - p, 0.75);
            const lateralFactor = Math.pow(1 - p, 2.1) * Math.cos(1.45 * Math.PI * p);

            this.currentElevation = this.returnStartElevation * verticalFactor;
            this.currentLateral = this.returnStartLateral * lateralFactor;
            this.contactNormU = THREE.MathUtils.lerp(this.contactNormU, 0.5, dt * 3.5);

            if (p >= 1.0) {
                this.resetToRest();
                deformedThisFrame = true;
            } else {
                this.applyDeformation();
                deformedThisFrame = true;
            }
            needsColorUpdate = true;
        }

        if (!deformedThisFrame && waveActive) {
            this.applyDeformation();
        }

        if (needsColorUpdate) {
            this.applyVertexChromaticProfile();
            if (this.secondaryStack) {
                this.secondaryStack.update();
            }
        }

        if (this.redDualTrail) {
            this.redDualTrail.update(dt);
        }

        if (this.label) {
            this.label.updateTransform(camera, dt);
        }
    }

    /**
     * Actualiza la geometría del hitbox volumétrico dinámico para que abarque de forma continua
     * desde la superficie base (y = 0) hasta la cara superior de la banda principal elevada,
     * incluyendo todas las bandas secundarias y los espacios verticales entre ellas (Sección 1).
     */
    updateVolumeHitbox() {
        if (!this.volumeHitboxGeo || !this.volumeHitboxRestPositions) return;

        const posAttr = this.volumeHitboxGeo.attributes.position;
        const arr = posAttr.array;
        const rest = this.volumeHitboxRestPositions;

        const { orientation, length, thickness, layerOffset = 0 } = this.config;
        const isHorizontal = orientation === "horizontal";
        const halfLen = length * 0.5;
        const isElevated = this.currentElevation > 0.001 || Math.abs(this.currentLateral) > 0.001;
        const maxElev = Math.max(0.01, this.config.maxElevation);
        const elevRatio = THREE.MathUtils.clamp(this.currentElevation / maxElev, 0, 1);
        const crestVolumeFactor = SCENE_CONFIG.bandDefaults.mountainCrestVolumeBoost || 0.30;
        const waveAllowance = (this.waveParams && this.waveParams.maxDisplacement)
            ? this.waveParams.maxDisplacement
            : 0.45;

        for (let i = 0; i < arr.length; i += 3) {
            const rx = rest[i];
            const ry = rest[i + 1];
            const rz = rest[i + 2];

            const uCoord = isHorizontal ? rx : rz;
            const s = THREE.MathUtils.clamp((uCoord + halfLen) / length, 0, 1);
            const archProfile = isElevated ? this.computeArchProfileAtNormalizedS(s) : 0.0;
            const waveDy = this.computeWaveDisplacementAtNormalizedS(s);
            const microHorizLat = this.computeHorizontalMicroOscillationAtNormalizedS(s);

            if (ry < 0) {
                // Base del volumen interactivo anclada en el plano del suelo para cubrir todos los huecos inferiores
                arr[i] = isHorizontal ? rx : rx + microHorizLat * 0.5;
                arr[i + 1] = -0.04 + layerOffset;
                arr[i + 2] = isHorizontal ? rz + microHorizLat * 0.5 : rz;
            } else {
                // Cumbre del volumen interactivo sobre la cara superior de la banda principal elevada
                const mountainCrestRelief = isElevated
                    ? thickness * crestVolumeFactor * elevRatio * archProfile
                    : 0.0;
                const topY =
                    layerOffset +
                    thickness * 1.18 +
                    this.currentElevation * archProfile +
                    mountainCrestRelief +
                    Math.max(waveDy, waveAllowance) +
                    0.18;
                const dLat = this.currentLateral * archProfile + microHorizLat;

                arr[i] = isHorizontal ? rx : rx + dLat;
                arr[i + 1] = topY;
                arr[i + 2] = isHorizontal ? rz + dLat : rz;
            }
        }

        posAttr.needsUpdate = true;
        this.volumeHitboxGeo.computeBoundingBox();
        this.volumeHitboxGeo.computeBoundingSphere();
    }

    applyDeformation() {
        const posAttr = this.geometry.attributes.position;
        const arr = posAttr.array;
        const rest = this.restPositions;

        const { orientation, length, thickness, layerOffset = 0 } = this.config;
        const isHorizontal = orientation === "horizontal";
        const halfLen = length * 0.5;
        const isElevated = this.currentElevation > 0.001 || Math.abs(this.currentLateral) > 0.001;
        const maxElev = Math.max(0.01, this.config.maxElevation);
        const elevRatio = THREE.MathUtils.clamp(this.currentElevation / maxElev, 0, 1);
        const crestVolumeFactor = SCENE_CONFIG.bandDefaults.mountainCrestVolumeBoost || 0.30;

        for (let i = 0; i < arr.length; i += 3) {
            const rx = rest[i];
            const ry = rest[i + 1];
            const rz = rest[i + 2];

            const uCoord = isHorizontal ? rx : rz;
            const s = THREE.MathUtils.clamp((uCoord + halfLen) / length, 0, 1);
            const archProfile = isElevated ? this.computeArchProfileAtNormalizedS(s) : 0.0;
            const waveDy = this.computeWaveDisplacementAtNormalizedS(s);
            const microHorizLat = this.computeHorizontalMicroOscillationAtNormalizedS(s);

            // Efecto de montaña (Sección 3.3): la cara superior de la banda principal adquiere mayor relieve
            // volumétrico en la cumbre al elevarse, mientras la cara inferior despeja el espacio para las capas secundarias
            const isTopVertex = (ry - layerOffset) > thickness * 0.5;
            const mountainCrestRelief = (isElevated && isTopVertex)
                ? thickness * crestVolumeFactor * elevRatio * archProfile
                : 0.0;

            const dy = this.currentElevation * archProfile + mountainCrestRelief + waveDy;
            const dLat = this.currentLateral * archProfile + microHorizLat;

            arr[i] = isHorizontal ? rx : rx + dLat;
            arr[i + 1] = ry + dy;
            arr[i + 2] = isHorizontal ? rz + dLat : rz;
        }

        posAttr.needsUpdate = true;
        this.geometry.computeVertexNormals();
        if (isElevated) {
            this.geometry.computeBoundingBox();
            this.geometry.computeBoundingSphere();
        }

        this.updateVolumeHitbox();

        if (isElevated || this.hoverVisualBlend > 0.001 || this.continuousGlowBlend > 0.001 || this.fadeInGlowPulse > 0.001) {
            const auraPos = this.auraGeo.attributes.position;
            const auraArr = auraPos.array;
            const auraRest = this.auraRestPositions;

            for (let j = 0; j < auraArr.length; j += 3) {
                const arx = auraRest[j];
                const ary = auraRest[j + 1];
                const arz = auraRest[j + 2];

                const uCoord = isHorizontal ? arx : arz;
                const s = THREE.MathUtils.clamp((uCoord + halfLen) / length, 0, 1);
                const archProfile = isElevated ? this.computeArchProfileAtNormalizedS(s) : 0.0;
                const waveDy = this.computeWaveDisplacementAtNormalizedS(s);
                const microHorizLat = this.computeHorizontalMicroOscillationAtNormalizedS(s);

                const dy = this.currentElevation * archProfile * 0.92 + waveDy * 0.85;
                const dLat = this.currentLateral * archProfile + microHorizLat;

                auraArr[j] = isHorizontal ? arx : arx + dLat;
                auraArr[j + 1] = ary + dy;
                auraArr[j + 2] = isHorizontal ? arz + dLat : arz;
            }
            auraPos.needsUpdate = true;
        }

        if (this.secondaryStack && isElevated) {
            this.secondaryStack.update();
        }
    }

    resetToRest() {
        this.state = "IDLE";
        this.isHovered = false;
        this.returnElapsed = 0;
        this.currentElevation = 0;
        this.currentLateral = 0;
        this.targetLateral = 0;
        this.returnStartElevation = 0;
        this.returnStartLateral = 0;
        this.contactNormU = 0.5;
        this.targetNormU = 0.5;
        this.initialContactTransverse = null;

        this.applyDeformation();

        const auraPos = this.auraGeo.attributes.position;
        auraPos.array.set(this.auraRestPositions);
        auraPos.needsUpdate = true;

        if (this.secondaryStack) {
            this.secondaryStack.reset();
        }
        if (this.redDualTrail) {
            this.redDualTrail.reset();
        }

        this.geometry.computeBoundingBox();
        this.geometry.computeBoundingSphere();
        this.applyVertexChromaticProfile();
    }
}

// ==========================================================
// 8. CAPA DE REFLEJO DE VIDRIO SOBRE TODA LA SUPERFICIE (Sección 4)
// ==========================================================

class SurfaceGlassReflectionLayer {
    constructor(parentGroup, width, depth) {
        this.width = width;
        this.depth = depth;
        this.active = false;
        this.progress = 0.0;

        this.geo = new THREE.PlaneGeometry(width, depth, 48, 36);
        this.geo.rotateX(-Math.PI * 0.5);
        this.geo.translate(0, 0.025, 0);

        const posAttr = this.geo.attributes.position;
        const colorArr = new Float32Array(posAttr.count * 3);
        this.geo.setAttribute("color", new THREE.BufferAttribute(colorArr, 3));

        this.mat = new THREE.MeshBasicMaterial({
            vertexColors: true,
            transparent: true,
            opacity: 0.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });

        this.mesh = new THREE.Mesh(this.geo, this.mat);
        this.mesh.visible = false;
        parentGroup.add(this.mesh);
    }

    trigger() {
        this.active = true;
        this.progress = 0.0;
        this.mesh.visible = true;
    }

    update(dt) {
        if (!this.active) return;

        this.progress += dt * 1.25;
        if (this.progress >= 1.0) {
            this.progress = 1.0;
            this.active = false;
            this.mat.opacity = 0.0;
            this.mesh.visible = false;
            return;
        }

        const posAttr = this.geo.attributes.position;
        const colorAttr = this.geo.attributes.color;
        const sweepCenter = -0.18 + this.progress * 1.36;
        const env = Math.sin(Math.PI * this.progress);

        for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const z = posAttr.getZ(i);
            const diagNorm = ((x / (this.width * 0.5)) + (z / (this.depth * 0.5)) + 2.0) * 0.25;

            const dist = Math.abs(diagNorm - sweepCenter);
            const mainBeam = Math.exp(-Math.pow(dist / 0.09, 2));
            const secondaryBeam = 0.4 * Math.exp(-Math.pow((diagNorm - (sweepCenter - 0.095)) / 0.045, 2));
            const val = THREE.MathUtils.clamp((mainBeam + secondaryBeam) * env, 0, 1);

            colorAttr.setXYZ(i, val * 0.88, val * 0.94, val * 1.0);
        }

        colorAttr.needsUpdate = true;
        this.mat.opacity = 0.34 * env;
    }
}

// ==========================================================
// 9. PLANO ESPACIAL DE REFERENCIA VISUALMENTE INFINITO Y CONSTRUCTORES DE MODELOS
// ==========================================================

/**
 * Fondo animado a pantalla completa con textura pixelizada tipo matriz de dithering
 * (puntos -> cruces '+' -> aspas '×' -> bloques tejidos) y bandas serpenteantes de luz y oscuridad (Secciones 3 y 4).
 * - Cambia automáticamente su color base entre Buenos Aires (#212420) y Valparaíso (#242020).
 * - Las bandas tienen un ancho aproximado de 1/12 del ancho de pantalla, bordes pixelizados,
 *   trayectorias sinuosas horizontales y verticales de ida y vuelta, y tiempos de cruce entre 6 y 15 segundos.
 */
class PixelatedSerpentineBackground3D {
    constructor(scene, initialModelKey = "buenos-aires") {
        this.scene = scene;
        this.bgCfg = SCENE_CONFIG.background || {};
        this.baseColors = this.bgCfg.modelBaseColors || {
            "buenos-aires": "#212420",
            "valparaiso": "#242020"
        };

        const initHex = this.baseColors[initialModelKey] || "#212420";
        this.currentBaseColor = new THREE.Color(initHex);
        this.targetBaseColor = new THREE.Color(initHex);

        this.buildFullScreenQuad();
        this.syncDocumentBodyColor(initHex);
    }

    syncDocumentBodyColor(hexString) {
        if (document && document.body) {
            document.body.style.backgroundColor = hexString;
        }
    }

    setTargetModel(modelKey) {
        const hex = this.baseColors[modelKey] || "#212420";
        this.targetBaseColor.set(hex);
        this.syncDocumentBodyColor(hex);
    }

    buildFullScreenQuad() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const geometry = new THREE.PlaneGeometry(2, 2);

        this.material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0.0 },
                uResolution: {
                    value: new THREE.Vector2(
                        Math.max(1, window.innerWidth * dpr),
                        Math.max(1, window.innerHeight * dpr)
                    )
                },
                uPixelRatio: { value: dpr },
                uBaseColor: { value: this.currentBaseColor.clone() },
                uBandWidthRatio: { value: this.bgCfg.bandWidthRatio || (1.0 / 12.0) }
            },
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position.xy, 0.999, 1.0);
                }
            `,
            fragmentShader: `
                varying vec2 vUv;
                uniform float uTime;
                uniform vec2 uResolution;
                uniform float uPixelRatio;
                uniform vec3 uBaseColor;
                uniform float uBandWidthRatio;

                // Ida y vuelta continua y sin saltos entre un borde y el opuesto en 'crossingDuration' segundos (6 a 15 s)
                float computeSmoothPingPong(float timeSec, float crossingDuration, float phaseOffset) {
                    float cyclePos = mod((timeSec / max(1.0, crossingDuration)) + phaseOffset, 2.0);
                    float rawTri = 1.0 - abs(cyclePos - 1.0);
                    float smoothTurn = 0.5 - 0.5 * cos(3.14159265 * rawTri);
                    return mix(rawTri, smoothTurn, 0.20);
                }

                // Evalúa una banda serpenteante horizontal (izquierda <-> derecha) con ancho ~1/12 del ancho de pantalla
                float evalHorizontalSnake(
                    vec2 cellUV,
                    float aspect,
                    float crossingDuration,
                    float phaseOffset,
                    float laneY,
                    float waveAmp,
                    float waveFreq,
                    float waveSpeed,
                    float bodyLen,
                    float bandWidthScale
                ) {
                    float halfW = 0.5 * uBandWidthRatio * bandWidthScale;
                    float margin = bodyLen * 0.55 + 0.08;
                    float headX = mix(-margin, 1.0 + margin, computeSmoothPingPong(uTime, crossingDuration, phaseOffset));

                    float dx = cellUV.x - headX;
                    float normAlong = dx / max(0.05, bodyLen * 0.5);
                    if (abs(normAlong) > 1.05) return 0.0;

                    float bodyEnvelope = smoothstep(1.05, 0.25, abs(normAlong));
                    // El grosor se afina suavemente en la cabeza y la cola de la serpiente
                    float localHalfWidth = halfW * (0.42 + 0.58 * sqrt(max(0.0, 1.0 - normAlong * normAlong * 0.82)));

                    // Trayectoria sinuosa compuesta en coordenadas normalizadas por el ancho de pantalla
                    float sinPath =
                        waveAmp * sin(cellUV.x * waveFreq + uTime * waveSpeed + phaseOffset * 6.2831) +
                        (waveAmp * 0.45) * cos(cellUV.x * (waveFreq * 1.65) - uTime * (waveSpeed * 0.72) + phaseOffset * 3.1415);

                    float centerY = laneY + sinPath;
                    // Convertir distancia vertical a unidades de ancho de pantalla (1/12 de W)
                    float dyInWidthUnits = abs(cellUV.y - centerY) / max(0.35, aspect);

                    float crossProfile = 1.0 - smoothstep(localHalfWidth * 0.28, localHalfWidth, dyInWidthUnits);
                    return crossProfile * bodyEnvelope;
                }

                // Evalúa una banda serpenteante vertical (arriba <-> abajo) con ancho ~1/12 del ancho de pantalla
                float evalVerticalSnake(
                    vec2 cellUV,
                    float crossingDuration,
                    float phaseOffset,
                    float laneX,
                    float waveAmp,
                    float waveFreq,
                    float waveSpeed,
                    float bodyLen,
                    float bandWidthScale
                ) {
                    float halfW = 0.5 * uBandWidthRatio * bandWidthScale;
                    float margin = bodyLen * 0.55 + 0.08;
                    float headY = mix(1.0 + margin, -margin, computeSmoothPingPong(uTime, crossingDuration, phaseOffset));

                    float dy = cellUV.y - headY;
                    float normAlong = dy / max(0.05, bodyLen * 0.5);
                    if (abs(normAlong) > 1.05) return 0.0;

                    float bodyEnvelope = smoothstep(1.05, 0.25, abs(normAlong));
                    float localHalfWidth = halfW * (0.42 + 0.58 * sqrt(max(0.0, 1.0 - normAlong * normAlong * 0.82)));

                    float sinPath =
                        waveAmp * sin(cellUV.y * waveFreq - uTime * waveSpeed + phaseOffset * 6.2831) +
                        (waveAmp * 0.45) * cos(cellUV.y * (waveFreq * 1.58) + uTime * (waveSpeed * 0.68) + phaseOffset * 4.12);

                    float centerX = laneX + sinPath;
                    float dxInWidthUnits = abs(cellUV.x - centerX);

                    float crossProfile = 1.0 - smoothstep(localHalfWidth * 0.28, localHalfWidth, dxInWidthUnits);
                    return crossProfile * bodyEnvelope;
                }

                // Matriz ordenada 4x4 (Bayer) para entrelazar bloques pixelizados en las transiciones de luminosidad
                float bayer4x4(vec2 cellId) {
                    vec2 m = mod(cellId, 4.0);
                    int x = int(m.x);
                    int y = int(m.y);
                    int idx = y * 4 + x;
                    if (idx == 0) return 0.0 / 16.0;
                    if (idx == 1) return 8.0 / 16.0;
                    if (idx == 2) return 2.0 / 16.0;
                    if (idx == 3) return 10.0 / 16.0;
                    if (idx == 4) return 12.0 / 16.0;
                    if (idx == 5) return 4.0 / 16.0;
                    if (idx == 6) return 14.0 / 16.0;
                    if (idx == 7) return 6.0 / 16.0;
                    if (idx == 8) return 3.0 / 16.0;
                    if (idx == 9) return 11.0 / 16.0;
                    if (idx == 10) return 1.0 / 16.0;
                    if (idx == 11) return 9.0 / 16.0;
                    if (idx == 12) return 15.0 / 16.0;
                    if (idx == 13) return 7.0 / 16.0;
                    if (idx == 14) return 13.0 / 16.0;
                    return 5.0 / 16.0;
                }

                void main() {
                    // Tamaño de micro-píxel y celda de glifo (6x6 micro-píxeles por celda, inspirado en la imagen de referencia)
                    float microPx = max(1.0, floor(1.8 * uPixelRatio + 0.5));
                    float cellSpanMicro = 6.0;
                    float cellSizePx = microPx * cellSpanMicro;

                    vec2 cellId = floor(gl_FragCoord.xy / cellSizePx);
                    vec2 localMicro = floor(mod(gl_FragCoord.xy, cellSizePx) / microPx);

                    // Coordenada UV cuantizada por celda y por macro-bloque para garantizar bordes pixelizados en las bandas
                    vec2 cellCenterUV = ((cellId + 0.5) * cellSizePx) / max(uResolution, vec2(1.0));
                    vec2 macroBlockUV = ((floor(cellId / 2.0) * 2.0 + 1.0) * cellSizePx) / max(uResolution, vec2(1.0));
                    vec2 evalUV = mix(cellCenterUV, macroBlockUV, 0.55);

                    float aspect = uResolution.x / max(1.0, uResolution.y);

                    // Patrón base de bloques suaves sobre todo el fondo para que la textura pixelizada sea siempre visible
                    float ambientBlocks =
                        0.50 * sin(macroBlockUV.x * 7.5 + uTime * 0.14) * cos(macroBlockUV.y * 6.2 - uTime * 0.11) +
                        0.50 * cos((macroBlockUV.x + macroBlockUV.y) * 5.0 - uTime * 0.09);

                    float lumField = 0.34 + 0.08 * ambientBlocks;

                    // 4 Bandas serpenteantes horizontales (duraciones de cruce entre 7.8s y 14.2s)
                    float hLight1 = evalHorizontalSnake(evalUV, aspect, 8.4,  0.12, 0.74, 0.058, 7.2, 0.55, 0.72, 1.02);
                    float hDark1  = evalHorizontalSnake(evalUV, aspect, 12.6, 0.63, 0.26, 0.064, 6.4, 0.42, 0.78, 1.06);
                    float hLight2 = evalHorizontalSnake(evalUV, aspect, 10.6, 1.28, 0.46, 0.050, 8.1, 0.48, 0.66, 0.96);
                    float hDark2  = evalHorizontalSnake(evalUV, aspect, 14.2, 1.74, 0.85, 0.054, 5.8, 0.38, 0.74, 1.00);

                    // 4 Bandas serpenteantes verticales (duraciones de cruce entre 7.2s y 13.6s)
                    float vLight1 = evalVerticalSnake(evalUV, 7.2,  0.34, 0.20, 0.055, 7.4, 0.58, 0.70, 1.00);
                    float vDark1  = evalVerticalSnake(evalUV, 11.4, 0.88, 0.80, 0.060, 6.2, 0.44, 0.76, 1.05);
                    float vLight2 = evalVerticalSnake(evalUV, 9.5,  1.45, 0.64, 0.048, 8.0, 0.50, 0.68, 0.95);
                    float vDark2  = evalVerticalSnake(evalUV, 13.6, 1.92, 0.38, 0.052, 6.8, 0.40, 0.75, 1.02);

                    float lightSnakes = clamp(hLight1 + hLight2 + vLight1 + vLight2, 0.0, 1.25);
                    float darkSnakes  = clamp(hDark1 + hDark2 + vDark1 + vDark2, 0.0, 1.15);

                    lumField += lightSnakes * 0.44 - darkSnakes * 0.27;
                    lumField = clamp(lumField, 0.03, 0.97);

                    // Entrelazado Bayer 4x4 entre celdas vecinas para reproducir la transición de glifos de la imagen adjunta
                    float ditherShift = (bayer4x4(cellId) - 0.5) * 0.16;
                    float ditheredLum = clamp(lumField + ditherShift, 0.0, 1.0);

                    // Coordenadas enteras dentro del glifo 5x5 centrado en la celda 6x6 (dejando 1 micro-píxel de margen)
                    float ix = localMicro.x;
                    float iy = localMicro.y;
                    float inGlyphBounds = (ix >= 1.0 && ix <= 5.0 && iy >= 1.0 && iy <= 5.0) ? 1.0 : 0.0;
                    float ax = abs(ix - 3.0);
                    float ay = abs(iy - 3.0);

                    float pixelOn = 0.0;
                    if (inGlyphBounds > 0.5) {
                        if (ditheredLum < 0.14) {
                            // Nivel 0 (Zonas más oscuras): puntos aislados dispersos
                            float sparseMask = mod(cellId.x + cellId.y * 2.0, 3.0) < 0.5 ? 1.0 : 0.0;
                            if (ax < 0.5 && ay < 0.5) pixelOn = sparseMask;
                        } else if (ditheredLum < 0.29) {
                            // Nivel 1: punto central 1x1 en cada celda
                            if (ax < 0.5 && ay < 0.5) pixelOn = 1.0;
                        } else if (ditheredLum < 0.44) {
                            // Nivel 2: micro-cruz / diamante corto
                            if ((ax + ay) <= 1.1) pixelOn = 1.0;
                        } else if (ditheredLum < 0.60) {
                            // Nivel 3: cruz '+' completa
                            if ((ax < 0.5 && ay <= 2.1) || (ay < 0.5 && ax <= 2.1)) pixelOn = 1.0;
                        } else if (ditheredLum < 0.77) {
                            // Nivel 4: aspa diagonal '×' característica de la imagen de referencia
                            if (abs(ax - ay) < 0.5 && ax <= 2.1) pixelOn = 1.0;
                        } else {
                            // Nivel 5 (Núcleo luminoso de las bandas): aspa '×' tejida con núcleo reforzado
                            if ((abs(ax - ay) < 0.5 && ax <= 2.1) || (ax + ay) <= 1.1 || (ax > 1.5 && ay < 0.5) || (ay > 1.5 && ax < 0.5)) {
                                pixelOn = 1.0;
                            }
                        }
                    }

                    // Variaciones exclusivas de oscuridad y luz a partir del color base del modelo activo (#212420 o #242020)
                    vec3 darkSubstrate = uBaseColor * mix(0.54, 0.88, lumField);
                    vec3 litGlyphTone  = uBaseColor * mix(1.16, 1.74, lumField);

                    vec3 finalColor = mix(darkSubstrate, litGlyphTone, pixelOn);
                    gl_FragColor = vec4(finalColor, 1.0);
                }
            `,
            depthTest: false,
            depthWrite: false
        });

        this.mesh = new THREE.Mesh(geometry, this.material);
        this.mesh.name = "pixelated-serpentine-background";
        this.mesh.frustumCulled = false;
        this.mesh.renderOrder = -1000;
        this.mesh.raycast = () => {};

        this.scene.add(this.mesh);
    }

    onResize() {
        if (!this.material) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.material.uniforms.uPixelRatio.value = dpr;
        this.material.uniforms.uResolution.value.set(
            Math.max(1, window.innerWidth * dpr),
            Math.max(1, window.innerHeight * dpr)
        );
    }

    update(dt) {
        if (!this.material) return;
        this.material.uniforms.uTime.value += dt;

        const colorSpeed = this.bgCfg.colorTransitionSpeed || 2.4;
        const blend = dt > 0 ? (1 - Math.exp(-colorSpeed * dt)) : 1.0;
        this.currentBaseColor.lerp(this.targetBaseColor, blend);
        this.material.uniforms.uBaseColor.value.copy(this.currentBaseColor);
    }
}

/**
 * Crea una superficie horizontal sólida cercana al modelo 3D con cuadrícula jerárquica
 * que desaparece progresivamente a corta distancia del modelo para coexistir con el fondo animado pixelizado (Sección 2).
 */
function createInfiniteReferenceSurface(options = {}) {
    const infCfg = SCENE_CONFIG.surface.infinitePlane || {};
    const coreWidth = options.coreWidth || 47.3;
    const coreDepth = options.coreDepth || 37.3;
    const yLevel = options.yLevel !== undefined
        ? options.yLevel
        : (SCENE_CONFIG.surface.recuadroDepth - 0.045);

    const expansion = infCfg.expansionMultiplier || 2.15;
    const planeWidth = coreWidth * expansion;
    const planeDepth = coreDepth * expansion;

    const geometry = new THREE.PlaneGeometry(planeWidth, planeDepth, 1, 1);
    geometry.rotateX(-Math.PI * 0.5);
    geometry.translate(0, yLevel, 0);

    const surfaceHex = options.surfaceColor !== undefined
        ? options.surfaceColor
        : (infCfg.surfaceColor || 0x151715);

    const material = new THREE.ShaderMaterial({
        uniforms: {
            uCoreHalfSize: { value: new THREE.Vector2(coreWidth * 0.5, coreDepth * 0.5) },
            uMajorStep: { value: options.majorStep || infCfg.majorGridStep || 10.0 },
            uMinorStep: {
                value: (options.majorStep || infCfg.majorGridStep || 10.0) /
                    Math.max(1, infCfg.minorGridSubdivisions || 4)
            },
            uSurfaceColor: { value: new THREE.Color(surfaceHex) },
            uMajorLineColor: { value: new THREE.Color(infCfg.majorLineColor || 0x565d68) },
            uMinorLineColor: { value: new THREE.Color(infCfg.minorLineColor || 0x33373e) },
            uAxisLineColor: { value: new THREE.Color(infCfg.axisLineColor || 0x68707e) },
            uCoreOpacity: { value: infCfg.coreOpacity !== undefined ? infCfg.coreOpacity : 0.96 },
            uMajorLineOpacity: { value: infCfg.majorLineOpacity !== undefined ? infCfg.majorLineOpacity : 0.36 },
            uMinorLineOpacity: { value: infCfg.minorLineOpacity !== undefined ? infCfg.minorLineOpacity : 0.17 },
            uFadeStart: { value: infCfg.fadeStartFactor !== undefined ? infCfg.fadeStartFactor : 0.66 },
            uSurfaceFadeEnd: { value: infCfg.surfaceFadeEndFactor !== undefined ? infCfg.surfaceFadeEndFactor : 1.30 },
            uFadeEnd: { value: infCfg.fadeEndFactor !== undefined ? infCfg.fadeEndFactor : 1.50 }
        },
        vertexShader: `
            varying vec3 vWorldPos;
            void main() {
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPos = worldPosition.xyz;
                gl_Position = projectionMatrix * viewMatrix * worldPosition;
            }
        `,
        fragmentShader: `
            varying vec3 vWorldPos;
            uniform vec2 uCoreHalfSize;
            uniform float uMajorStep;
            uniform float uMinorStep;
            uniform vec3 uSurfaceColor;
            uniform vec3 uMajorLineColor;
            uniform vec3 uMinorLineColor;
            uniform vec3 uAxisLineColor;
            uniform float uCoreOpacity;
            uniform float uMajorLineOpacity;
            uniform float uMinorLineOpacity;
            uniform float uFadeStart;
            uniform float uSurfaceFadeEnd;
            uniform float uFadeEnd;

            float computeGridLineFactor(vec2 coord, float stepSize, float thicknessPx) {
                vec2 scaled = coord / max(0.0001, stepSize);
                vec2 deriv = fwidth(scaled);
                vec2 gridDist = abs(fract(scaled - 0.5) - 0.5) / max(deriv, vec2(0.0001));
                float lineDist = min(gridDist.x, gridDist.y);
                return 1.0 - smoothstep(0.0, thicknessPx, lineDist);
            }

            float computeAxisLineFactor(vec2 coord, float thicknessPx) {
                vec2 deriv = max(fwidth(coord), vec2(0.0001));
                vec2 axisDist = abs(coord) / deriv;
                float minAxis = min(axisDist.x, axisDist.y);
                return 1.0 - smoothstep(0.0, thicknessPx, minAxis);
            }

            void main() {
                vec2 xz = vWorldPos.xz;

                // Distancia adaptada a la silueta rectangular redondeada de cada modelo para que
                // la superficie sólida se mantenga ceñida al entorno cercano del modelo (Sección 2)
                vec2 normCoord = abs(xz) / max(uCoreHalfSize, vec2(1.0));
                float boxDist = max(normCoord.x, normCoord.y);
                float radialDist = length(normCoord);
                vec2 cornerExcess = max(normCoord - vec2(0.72), vec2(0.0));
                float roundedBoxDist = max(boxDist, 0.72 + length(cornerExcess));
                float modelDist = mix(roundedBoxDist, radialDist, 0.34);

                // Máscara exterior cercana al modelo que llega a 0 sin cortes ni bordes geométricos visibles
                float outerHorizonMask = 1.0 - smoothstep(uFadeStart, uFadeEnd, modelDist);
                outerHorizonMask = pow(max(0.0, outerHorizonMask), 1.35);

                if (outerHorizonMask <= 0.001) {
                    discard;
                }

                // La superficie sólida desaparece a corta distancia del modelo, dejando ver el fondo pixelizado
                float surfaceFillFade = 1.0 - smoothstep(uFadeStart, uSurfaceFadeEnd, modelDist);
                surfaceFillFade = pow(max(0.0, surfaceFillFade), 1.30);

                // La cuadrícula cercana se atenúa progresivamente junto con la superficie
                float minorGridFade = (1.0 - smoothstep(uFadeStart * 0.92, uSurfaceFadeEnd * 0.96, modelDist)) * outerHorizonMask;
                float majorGridFade = (1.0 - smoothstep(uFadeStart, uFadeEnd, modelDist)) * outerHorizonMask;

                float minorLine = computeGridLineFactor(xz, uMinorStep, 1.15) * uMinorLineOpacity * minorGridFade;
                float majorLine = computeGridLineFactor(xz, uMajorStep, 1.35) * uMajorLineOpacity * majorGridFade;
                float axisLine = computeAxisLineFactor(xz, 1.40) * (uMajorLineOpacity * 1.10) * majorGridFade;

                float baseAlpha = uCoreOpacity * surfaceFillFade;
                float lineAlpha = max(minorLine, max(majorLine, axisLine));
                float finalAlpha = clamp(baseAlpha + lineAlpha * (1.0 - baseAlpha * 0.35), 0.0, 0.97) * outerHorizonMask;

                if (finalAlpha <= 0.002) {
                    discard;
                }

                vec3 color = uSurfaceColor;
                color = mix(color, uMinorLineColor, clamp(minorLine * 1.8, 0.0, 1.0));
                color = mix(color, uMajorLineColor, clamp(majorLine * 2.1, 0.0, 1.0));
                color = mix(color, uAxisLineColor, clamp(axisLine * 2.0, 0.0, 1.0));

                gl_FragColor = vec4(color, finalAlpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        extensions: {
            derivatives: true
        }
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = options.name || "infinite-reference-plane";
    mesh.receiveShadow = false;
    mesh.renderOrder = -2;
    // Evitar cualquier interferencia con el raycasting o selección de las bandas
    mesh.raycast = () => {};

    return mesh;
}

// 9.1 Constructor del Modelo de Buenos Aires (Barrio de San Nicolás)
function createBuenosAiresModel(scene) {
    const rootGroup = new THREE.Group();
    rootGroup.name = "modelo-buenos-aires";
    scene.add(rootGroup);

    const dataEngine = new ChromaticDataEngine(
        BUENOS_AIRES_RAW_RECORDS,
        BUENOS_AIRES_STREET_DETAILS,
        BUENOS_AIRES_VALIDATION
    );

    const {
        width,
        depth,
        columns,
        rows,
        tabExtension,
        gridColor,
        gridLineWidth,
        recuadroOuterSize,
        recuadroInnerSize,
        recuadroDepth,
        recuadroDarkColor,
        recuadroMidColor
    } = SCENE_CONFIG.surface;

    const bandDef = SCENE_CONFIG.bandDefaults;
    const labelDef = SCENE_CONFIG.bandLabelDefaults;
    const totalW = width + bandDef.width + tabExtension * 2;
    const totalD = depth + bandDef.width + tabExtension * 2;

    // Superficie de referencia visualmente infinita + recuadros del modelo
    const surfaceGroup = new THREE.Group();
    const infinitePlaneMesh = createInfiniteReferenceSurface({
        name: "buenos-aires-infinite-plane",
        coreWidth: totalW,
        coreDepth: totalD,
        majorStep: 10.0,
        yLevel: recuadroDepth - 0.045
    });
    surfaceGroup.add(infinitePlaneMesh);

    const gridMat = new THREE.MeshBasicMaterial({ color: gridColor, side: THREE.DoubleSide });
    const linePositions = [];
    const halfW = width * 0.5;
    const halfD = depth * 0.5;

    for (let c = 0; c <= columns; c++) {
        const x = -halfW + (c / columns) * width;
        const stripGeo = new THREE.PlaneGeometry(gridLineWidth, totalD);
        stripGeo.rotateX(-Math.PI * 0.5);
        stripGeo.translate(x, 0.001, 0);
        surfaceGroup.add(new THREE.Mesh(stripGeo, gridMat));
        linePositions.push(x, 0.002, -totalD * 0.5, x, 0.002, totalD * 0.5);
    }

    for (let r = 0; r <= rows; r++) {
        const z = -halfD + (r / rows) * depth;
        const stripGeo = new THREE.PlaneGeometry(totalW, gridLineWidth);
        stripGeo.rotateX(-Math.PI * 0.5);
        stripGeo.translate(0, 0.001, z);
        surfaceGroup.add(new THREE.Mesh(stripGeo, gridMat));
        linePositions.push(-totalW * 0.5, 0.002, z, totalW * 0.5, 0.002, z);
    }

    const darkBlockMat = new THREE.MeshStandardMaterial({ color: recuadroDarkColor, roughness: 0.88, metalness: 0.04 });
    const midBlockMat = new THREE.MeshStandardMaterial({ color: recuadroMidColor, roughness: 0.85, metalness: 0.05 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xd8dee9, side: THREE.DoubleSide });

    const cellW = width / columns;
    const cellD = depth / rows;
    const startX = -halfW + cellW * 0.5;
    const startZ = -halfD + cellD * 0.5;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            const cx = startX + c * cellW;
            const cz = startZ + r * cellD;
            const halfOuter = recuadroOuterSize * 0.5;
            const yFrame = 0.003;

            linePositions.push(
                cx - halfOuter, yFrame, cz - halfOuter, cx + halfOuter, yFrame, cz - halfOuter,
                cx + halfOuter, yFrame, cz - halfOuter, cx + halfOuter, yFrame, cz + halfOuter,
                cx + halfOuter, yFrame, cz + halfOuter, cx - halfOuter, yFrame, cz + halfOuter,
                cx - halfOuter, yFrame, cz + halfOuter, cx - halfOuter, yFrame, cz - halfOuter
            );

            const innerGeo = new THREE.PlaneGeometry(recuadroInnerSize, recuadroInnerSize);
            innerGeo.rotateX(-Math.PI * 0.5);
            innerGeo.translate(cx, recuadroDepth, cz);

            const isMidRowHighlight = (r === 1 && c >= 1);
            const innerMesh = new THREE.Mesh(innerGeo, isMidRowHighlight ? midBlockMat : darkBlockMat);
            innerMesh.receiveShadow = true;
            surfaceGroup.add(innerMesh);

            if (r === 2 && c === 0) {
                const passageGroup = new THREE.Group();
                passageGroup.position.set(cx, recuadroDepth + 0.012, cz);
                passageGroup.rotation.y = Math.PI * 0.25;

                const numRungs = 9;
                const span = recuadroInnerSize * 1.12;
                for (let k = 0; k < numRungs; k++) {
                    const offset = -span * 0.5 + (k / (numRungs - 1)) * span;
                    const rungGeo = new THREE.PlaneGeometry(0.28, 0.72);
                    rungGeo.rotateX(-Math.PI * 0.5);
                    rungGeo.translate(offset, 0, 0);
                    passageGroup.add(new THREE.Mesh(rungGeo, stripeMat));
                }
                surfaceGroup.add(passageGroup);
            }
        }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    surfaceGroup.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: gridColor })));
    rootGroup.add(surfaceGroup);

    // Bandas y etiquetas 3D
    const bands = [];
    const bandsById = new Map();
    const bandLabelsById = new Map();

    dataEngine.recordsById.forEach((rec) => {
        if (rec.type !== "horizontal" && rec.type !== "vertical") return;

        const isH = rec.type === "horizontal";
        const zPos = isH ? (-halfD + (rec.rowIndex / rows) * surfDFromCfg()) : 0;
        const xPos = isH ? 0 : (-halfW + (rec.colIndex / columns) * width);
        const len = isH ? totalW : totalD;
        const layerOffset = isH ? (rec.rowIndex * 0.0015) : (0.007 + rec.colIndex * 0.0015);

        const bandCfg = {
            id: rec.id,
            name: rec.name,
            orientation: rec.type,
            width: bandDef.width,
            thickness: rec.principalHeight || bandDef.thickness,
            length: len,
            position: { x: xPos, y: 0, z: zPos },
            maxElevation: rec.hoverElevation || bandDef.maxElevation,
            animationSpeed: bandDef.animationSpeed,
            returnDuration: bandDef.returnDuration,
            maxLateralOffset: bandDef.maxLateralOffset,
            lateralSensitivity: bandDef.lateralSensitivity,
            layerOffset
        };

        const band = new ElasticBand(bandCfg, rootGroup, dataEngine);
        bands.push(band);
        bandsById.set(band.id, band);

        const labelCfg = {
            id: `etiqueta-${rec.id}`,
            bandId: rec.id,
            text: rec.name,
            position: { x: xPos, y: 0, z: zPos },
            initialHeight: labelDef.initialHeight,
            hoverHeight: labelDef.hoverHeight,
            separation: labelDef.separation,
            hoverScale: labelDef.hoverScale,
            initialOrientation: { x: -Math.PI * 0.5, y: 0, z: isH ? 0 : Math.PI * 0.5 },
            orientationInDuration: labelDef.orientationInDuration,
            orientationOutDuration: labelDef.orientationOutDuration,
            maxBloomIntensity: labelDef.maxBloomIntensity,
            textSize: isH ? labelDef.textSize : labelDef.textSize * 0.92
        };

        const label = new BandLabel3D(labelCfg, band, rootGroup, dataEngine);
        band.label = label;
        bandLabelsById.set(label.id, label);
    });

    function surfDFromCfg() {
        return SCENE_CONFIG.surface.depth;
    }

    const hBands = bands.filter((b) => b.config.orientation === "horizontal");
    const vBands = bands.filter((b) => b.config.orientation === "vertical");
    hBands.forEach((hb) => hb.setPerpendicularBands(vBands));
    vBands.forEach((vb) => vb.setPerpendicularBands(hBands));

    const surfaceReflection = new SurfaceGlassReflectionLayer(rootGroup, totalW, totalD);

    return {
        key: "buenos-aires",
        city: "Buenos Aires",
        neighborhood: "Barrio de San Nicolás",
        switchButtonText: "Modelo de Valparaíso",
        rootGroup,
        dataEngine,
        bands,
        bandsById,
        bandLabelsById,
        surfaceReflection,
        triggerSurfaceReflection() {
            this.surfaceReflection.trigger();
            this.bands.forEach((b) => b.triggerGlobalSurfaceSweep());
        }
    };
}

// 9.2 Constructor del Modelo de Valparaíso (Barrio Puerto)
// Fiel al mapa de referencia de Barrio Puerto y a los 22 registros de la tabla de Valparaíso
function createValparaisoModel(scene) {
    const rootGroup = new THREE.Group();
    rootGroup.name = "modelo-valparaiso";
    rootGroup.visible = false;
    scene.add(rootGroup);

    const dataEngine = new ChromaticDataEngine(
        VALPARAISO_RAW_RECORDS,
        VALPARAISO_STREET_DETAILS,
        VALPARAISO_VALIDATION
    );

    const {
        gridColor,
        recuadroDepth,
        recuadroDarkColor,
        recuadroMidColor,
        baseColor,
        baseOpacity
    } = SCENE_CONFIG.surface;

    const bandDef = SCENE_CONFIG.bandDefaults;
    const labelDef = SCENE_CONFIG.bandLabelDefaults;

    const totalW = 47.6;
    const totalD = 36.6;

    const surfaceGroup = new THREE.Group();

    // Superficie de referencia cercana adaptada a las dimensiones del modelo de Valparaíso
    const infinitePlaneMesh = createInfiniteReferenceSurface({
        name: "valparaiso-infinite-plane",
        coreWidth: totalW,
        coreDepth: totalD,
        majorStep: 10.0,
        yLevel: recuadroDepth - 0.045,
        surfaceColor:
            (SCENE_CONFIG.surface.infinitePlane && SCENE_CONFIG.surface.infinitePlane.valparaisoSurfaceColor) ||
            0x171515
    });
    surfaceGroup.add(infinitePlaneMesh);

    const darkBlockMat = new THREE.MeshStandardMaterial({ color: recuadroDarkColor, roughness: 0.88, metalness: 0.04 });
    const midBlockMat = new THREE.MeshStandardMaterial({ color: recuadroMidColor, roughness: 0.85, metalness: 0.05 });
    const rungMat = new THREE.MeshBasicMaterial({ color: 0xd8dee9, side: THREE.DoubleSide });

    const linePositions = [];
    const yFrame = 0.003;

    // Función auxiliar para añadir un bloque/manzana de Barrio Puerto con su marco exterior #4a4a4a,
    // su interior hundido y sus pasajes escalonados verticales según la imagen de referencia
    function addValpoBlock(cx, cz, outerW, outerD, innerW, innerD, isHighlight, passageXCoords = []) {
        const hw = outerW * 0.5;
        const hd = outerD * 0.5;

        linePositions.push(
            cx - hw, yFrame, cz - hd, cx + hw, yFrame, cz - hd,
            cx + hw, yFrame, cz - hd, cx + hw, yFrame, cz + hd,
            cx + hw, yFrame, cz + hd, cx - hw, yFrame, cz + hd,
            cx - hw, yFrame, cz + hd, cx - hw, yFrame, cz - hd
        );

        const innerGeo = new THREE.PlaneGeometry(innerW, innerD);
        innerGeo.rotateX(-Math.PI * 0.5);
        innerGeo.translate(cx, recuadroDepth, cz);

        const innerMesh = new THREE.Mesh(innerGeo, isHighlight ? midBlockMat : darkBlockMat);
        innerMesh.receiveShadow = true;
        surfaceGroup.add(innerMesh);

        // Pasajes escalonados (peldaños blancos que atraviesan los bloques en Almte. Muñoz, Almte. Goñi y Almte. Pérez)
        const numRungs = 9;
        const rungW = 0.78;
        const rungD = 0.30;
        const spanZ = innerD * 0.88;

        passageXCoords.forEach((pxWorld) => {
            for (let k = 0; k < numRungs; k++) {
                const zOff = cz - spanZ * 0.5 + (k / (numRungs - 1)) * spanZ;
                const rGeo = new THREE.PlaneGeometry(rungW, rungD);
                rGeo.rotateX(-Math.PI * 0.5);
                rGeo.translate(pxWorld, recuadroDepth + 0.015, zOff);
                surfaceGroup.add(new THREE.Mesh(rGeo, rungMat));
            }
        });
    }

    // Disposición exacta de las manzanas según el mapa de referencia de Barrio Puerto:
    // Columna 1 (izquierda de Sotomayor 1: x = -21.2)
    addValpoBlock(-21.2, -10.0, 5.4, 6.2, 3.9, 4.5, false);
    addValpoBlock(-21.2,   0.0, 5.4, 6.2, 3.9, 4.5, false);
    addValpoBlock(-21.2,  10.0, 5.4, 6.2, 3.9, 4.5, false);

    // Columna 2 (entre Sotomayor 1 y Sotomayor 2: x = -12.4, con Plaza Sotomayor en el centro)
    addValpoBlock(-12.4, -10.0, 5.8, 6.2, 4.2, 4.5, false);
    addValpoBlock(-12.4,   0.0, 5.8, 6.2, 4.2, 4.5, true); // Plaza Sotomayor
    addValpoBlock(-12.4,  10.0, 5.8, 6.2, 4.2, 4.5, false);

    // Fila 1 Central-Derecha (gran bloque alargado entre Serrano y Cochrane: x de -4.6 a +14.3,
    // atravesado por los 3 pasajes escalonados de Almte. Muñoz, Almte. Goñi y Almte. Pérez)
    addValpoBlock(4.85, -10.0, 18.9, 6.2, 17.2, 4.5, true, [1.8, 7.2, 12.1]);

    // Fila 2 y Fila 3 Central (bloques entre Sotomayor 2 y Almte. Goñi: x = -0.5, atravesados por Almte. Muñoz)
    addValpoBlock(-0.5,  0.0, 8.8, 6.2, 7.2, 4.5, true, [1.8]);
    addValpoBlock(-0.5, 10.0, 8.8, 6.2, 7.2, 4.5, false, [1.8]);

    // Fila 2 Derecha (bloque entre Almte. Goñi y Clave: x = 12.1, atravesado por el pasaje Almte. Pérez)
    addValpoBlock(12.1, 0.0, 5.8, 6.2, 4.2, 4.5, true, [12.1]);

    // Fila 3 Derecha (bloque sólido entre Almte. Goñi y Clave: x = 12.1, sin pasaje porque Almte. Pérez termina en Blanco)
    addValpoBlock(12.1, 10.0, 5.8, 6.2, 4.2, 4.5, false, []);

    // Columna 5 (derecha de Clave / San Martín / Plaza Echaurren: x = 20.3)
    addValpoBlock(20.3, -10.0, 3.8, 6.2, 2.5, 4.5, false);
    addValpoBlock(20.3,   0.0, 3.8, 6.2, 2.5, 4.5, false);
    addValpoBlock(20.3,  10.0, 3.8, 6.2, 2.5, 4.5, false);

    // Contorno superior con las 2 pestañas salientes de Sotomayor 1 y Sotomayor 2 y línea inferior costera
    const topZ = -16.8;
    const tabTopZ = -18.3;
    const botZ = 16.8;
    linePositions.push(
        -23.6, yFrame, topZ, -18.4, yFrame, topZ,
        -18.4, yFrame, topZ, -18.4, yFrame, tabTopZ,
        -18.4, yFrame, tabTopZ, -16.2, yFrame, tabTopZ,
        -16.2, yFrame, tabTopZ, -16.2, yFrame, topZ,
        -16.2, yFrame, topZ,  -8.6, yFrame, topZ,
         -8.6, yFrame, topZ,  -8.6, yFrame, tabTopZ,
         -8.6, yFrame, tabTopZ, -6.4, yFrame, tabTopZ,
         -6.4, yFrame, tabTopZ, -6.4, yFrame, topZ,
         -6.4, yFrame, topZ,  23.6, yFrame, topZ,
        -23.6, yFrame, botZ,  23.6, yFrame, botZ
    );

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    surfaceGroup.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: gridColor })));

    // Textos 3D de hitos geográficos acostados y ligeramente hundidos del mapa de Barrio Puerto
    const landmarks = [
        { lines: ["Plaza", "Sotomayor"], x: -12.4, z: 0.0, y: recuadroDepth + 0.03, size: 1.05, rotZ: 0, color: "#94a3b8" },
        { lines: ["Ascensor", "Cordillera"], x: 7.5, z: -17.55, y: -0.08, size: 0.86, rotZ: 0, color: "#8a94a6" },
        { lines: ["Estación", "Puerto"], x: -16.8, z: 17.65, y: -0.08, size: 0.84, rotZ: 0, color: "#8a94a6", italic: true },
        { lines: ["Puerto"], x: 2.2, z: 17.55, y: -0.08, size: 0.90, rotZ: 0, color: "#94a3b8" },
        { lines: ["Plaza", "Echaurren"], x: 23.25, z: -10.0, y: -0.08, size: 0.85, rotZ: Math.PI * 0.5, color: "#8a94a6" }
    ];

    const landmarkMeshes = [];
    landmarks.forEach((lm) => {
        const { texture, aspect } = createStaticLandmarkTexture(lm.lines, {
            color: lm.color,
            italic: Boolean(lm.italic)
        });
        const g = new THREE.PlaneGeometry(lm.size * aspect, lm.size);
        const m = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: 0.9,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(g, m);
        mesh.position.set(lm.x, lm.y, lm.z);
        mesh.rotation.order = "XYZ";
        mesh.rotation.set(-Math.PI * 0.5, 0, lm.rotZ || 0);
        surfaceGroup.add(mesh);
        landmarkMeshes.push({ mesh, config: lm });
    });

    rootGroup.add(surfaceGroup);

    // Construcción de las bandas 3D de Valparaíso y sus etiquetas
    const bands = [];
    const bandsById = new Map();
    const bandLabelsById = new Map();

    let hLayerIdx = 0;
    let vLayerIdx = 0;

    dataEngine.recordsById.forEach((rec) => {
        if ((rec.type !== "horizontal" && rec.type !== "vertical") || !rec.customGeom) return;

        const isH = rec.type === "horizontal";
        const g = rec.customGeom;
        const layerOffset = isH ? (hLayerIdx++ * 0.0014) : (0.009 + vLayerIdx++ * 0.0014);

        const bandCfg = {
            id: rec.id,
            name: rec.name,
            orientation: rec.type,
            width: g.width || bandDef.width,
            thickness: rec.principalHeight || bandDef.thickness,
            length: g.length,
            position: { x: g.x, y: 0, z: g.z },
            maxElevation: rec.hoverElevation || bandDef.maxElevation,
            animationSpeed: bandDef.animationSpeed,
            returnDuration: bandDef.returnDuration,
            maxLateralOffset: bandDef.maxLateralOffset,
            lateralSensitivity: bandDef.lateralSensitivity,
            layerOffset
        };

        const band = new ElasticBand(bandCfg, rootGroup, dataEngine);
        bands.push(band);
        bandsById.set(band.id, band);

        const textScale = g.textSizeScale || (isH ? 1.0 : 0.90);
        const labelCfg = {
            id: `etiqueta-${rec.id}`,
            bandId: rec.id,
            text: rec.labelText || rec.name,
            position: {
                x: g.x + (g.labelOffsetX || 0),
                y: 0,
                z: g.z + (g.labelOffsetZ || 0)
            },
            initialHeight: labelDef.initialHeight,
            hoverHeight: labelDef.hoverHeight,
            separation: labelDef.separation,
            hoverScale: labelDef.hoverScale,
            initialOrientation: { x: -Math.PI * 0.5, y: 0, z: isH ? 0 : Math.PI * 0.5 },
            orientationInDuration: labelDef.orientationInDuration,
            orientationOutDuration: labelDef.orientationOutDuration,
            maxBloomIntensity: labelDef.maxBloomIntensity,
            textSize: labelDef.textSize * textScale
        };

        const label = new BandLabel3D(labelCfg, band, rootGroup, dataEngine);
        band.label = label;
        bandLabelsById.set(label.id, label);
    });

    const hBands = bands.filter((b) => b.config.orientation === "horizontal");
    const vBands = bands.filter((b) => b.config.orientation === "vertical");
    hBands.forEach((hb) => hb.setPerpendicularBands(vBands));
    vBands.forEach((vb) => vb.setPerpendicularBands(hBands));

    const surfaceReflection = new SurfaceGlassReflectionLayer(rootGroup, totalW, totalD);

    return {
        key: "valparaiso",
        city: "Valparaíso",
        neighborhood: "Barrio Puerto",
        switchButtonText: "Modelo de Buenos Aires",
        rootGroup,
        dataEngine,
        bands,
        bandsById,
        bandLabelsById,
        landmarkMeshes,
        surfaceReflection,
        triggerSurfaceReflection() {
            this.surfaceReflection.trigger();
            this.bands.forEach((b) => b.triggerGlobalSurfaceSweep());
        }
    };
}

// ==========================================================
// 10. ICONOS SVG Y CONTROLADOR DEL PANEL DE INFORMACIÓN
// ==========================================================

const PANEL_ICONS = {
    mayorDificultad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    menorDificultad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    mediaDificultad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    veredas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L8 5"/><path d="M16 5l4 14"/><line x1="12" y1="6" x2="12" y2="8"/><line x1="12" y1="11" x2="12" y2="13"/><line x1="12" y1="16" x2="12" y2="18"/></svg>`,
    cruces: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    ruido: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
    iluminacion: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    descanso: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/><path d="M5 12v6"/><path d="M19 12v6"/><path d="M6 8h12a1 1 0 0 1 1 1v3H5V9a1 1 0 0 1 1-1z"/></svg>`
};

class StreetInfoPanelController {
    constructor(onPanelCloseCallback) {
        this.panelEl = document.getElementById("street-info-panel");
        this.closeBtn = document.getElementById("panel-close-btn");
        this.streetNameEl = document.getElementById("panel-street-name");
        this.activeTabBadgeEl = document.getElementById("panel-active-tab-badge");
        this.activeTabLabelEl = document.getElementById("panel-active-tab-label");
        this.distBarEl = document.getElementById("panel-distribution-bar");
        this.distLegendEl = document.getElementById("panel-distribution-legend");
        this.scrollBodyEl = document.getElementById("panel-scroll-body");

        this.difficultyStatsEl = document.getElementById("panel-difficulty-stats");
        this.urbanStatsEl = document.getElementById("panel-urban-stats");
        this.commentsNegEl = document.getElementById("panel-comments-negative");
        this.commentsPosEl = document.getElementById("panel-comments-positive");
        this.commentsMixWrapEl = document.getElementById("panel-comments-mixed-wrap");
        this.commentsMixEl = document.getElementById("panel-comments-mixed");
        this.otherAspectsEl = document.getElementById("panel-other-aspects");
        this.emotionsEl = document.getElementById("panel-emotions");

        this.currentBandId = null;
        this.isOpen = false;
        this.activeTab = "informacion";
        this.onPanelCloseCallback = onPanelCloseCallback;

        this.bindEvents();
    }

    bindEvents() {
        this.closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.close(true);
        });

        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && this.isOpen) {
                this.close(true);
            }
        });
    }

    openForBand(band, tabName = "informacion") {
        if (!band) return;
        const record = band.getDataRecord();
        if (!record) return;

        const details = band.dataEngine.getStreetDetails(band.id) || {
            id: band.id,
            name: record.name,
            isPendingDetailedData: true,
            difficultyStats: { mayorDificultad: null, menorDificultad: null, mediaDificultad: null },
            urbanAspects: {},
            comentariosNegativos: [],
            comentariosPositivos: [],
            otrosAspectos: [],
            emociones: []
        };

        this.currentBandId = band.id;
        this.isOpen = true;
        this.activeTab = tabName;

        if (this.activeTabBadgeEl) {
            this.activeTabBadgeEl.setAttribute("data-active-tab", this.activeTab);
        }
        if (this.activeTabLabelEl) {
            this.activeTabLabelEl.textContent =
                this.activeTab === "informacion" ? "Información" : this.activeTab;
        }

        this.streetNameEl.textContent = record.name;
        const titleColor = record.visualColor.clone();
        const hsl = { h: 0, s: 0, l: 0 };
        titleColor.getHSL(hsl);
        titleColor.setHSL(hsl.h, Math.max(0.65, hsl.s), Math.max(0.62, hsl.l));
        const titleHex = `#${titleColor.getHexString()}`;
        this.streetNameEl.style.color = titleHex;

        const badgeDot = this.activeTabBadgeEl
            ? this.activeTabBadgeEl.querySelector(".badge-dot")
            : null;
        if (badgeDot) {
            badgeDot.style.backgroundColor = titleHex;
            badgeDot.style.boxShadow = `0 0 8px ${titleHex}`;
        }

        this.renderChromaticDistribution(record);
        this.renderQuantitativeStats(details, record);
        this.renderComments(details);
        this.renderSecondaryMetadata(details);

        this.scrollBodyEl.scrollTop = 0;
        this.panelEl.classList.add("is-open");
        this.panelEl.setAttribute("aria-hidden", "false");
    }

    renderChromaticDistribution(record) {
        const total = record.green + record.yellow + record.red;
        const pctG = total > 0 ? (record.green / total) * 100 : 0;
        const pctY = total > 0 ? (record.yellow / total) * 100 : 0;
        const pctR = total > 0 ? (record.red / total) * 100 : 0;

        this.distBarEl.innerHTML = "";

        const segments = [
            { key: "green", pct: pctG, cls: "dist-green" },
            { key: "yellow", pct: pctY, cls: "dist-yellow" },
            { key: "red", pct: pctR, cls: "dist-red" }
        ];

        segments.forEach((seg) => {
            if (seg.pct > 0) {
                const div = document.createElement("div");
                div.className = `dist-segment ${seg.cls}`;
                div.style.width = `${seg.pct.toFixed(2)}%`;
                this.distBarEl.appendChild(div);
            }
        });

        const fmt = (val) => `${val.toFixed(1).replace(".", ",")}%`;

        this.distLegendEl.innerHTML = `
            <span class="legend-item ${pctG === 0 ? "is-zero" : ""}">
                <span class="legend-dot dot-green"></span>
                Verde: <strong>${fmt(pctG)}</strong>
            </span>
            <span class="legend-item ${pctY === 0 ? "is-zero" : ""}">
                <span class="legend-dot dot-yellow"></span>
                Amarillo: <strong>${fmt(pctY)}</strong>
            </span>
            <span class="legend-item ${pctR === 0 ? "is-zero" : ""}">
                <span class="legend-dot dot-red"></span>
                Rojo: <strong>${fmt(pctR)}</strong>
            </span>
        `;
    }

    renderQuantitativeStats(details, record) {
        const d = details.difficultyStats || {};
        const u = details.urbanAspects || {};

        if (details.isValparaisoSurvey) {
            const fmtNum = (val) => (val !== null && val !== undefined)
                ? `${val.toFixed(2).replace(".", ",")} / 5`
                : null;

            const mediaGenStr = fmtNum(d.mediaDificultad);
            const mediaMayorStr = fmtNum(d.mediaEnMayor);

            const mediaGeneralHtml = mediaGenStr
                ? `<span class="stat-value">${mediaGenStr}</span>`
                : `<span class="stat-value is-unavailable">Sin datos suficientes</span>`;

            const mediaMayorHtml = mediaMayorStr
                ? `<span class="stat-value">${mediaMayorStr}</span>`
                : `<span class="stat-value is-unavailable">Sin menciones en mayor dif.</span>`;

            const levelsHtml = (d.distribucionNiveles || [])
                .map((item) => `
                    <div class="diff-level-cell ${item.count > 0 ? "has-count" : ""}">
                        <span class="diff-level-num">Nivel ${item.nivel}</span>
                        <span class="diff-level-val">${item.count}</span>
                        <span class="diff-level-pct">${item.pct.toFixed(0)}%</span>
                    </div>
                `)
                .join("");

            this.difficultyStatsEl.innerHTML = `
                <div class="stat-row">
                    <span class="stat-icon" aria-hidden="true">${PANEL_ICONS.mayorDificultad}</span>
                    <span class="stat-label">Menciones en mayor dificultad</span>
                    <span class="stat-value">${d.mayorDificultad}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-icon" aria-hidden="true">${PANEL_ICONS.menorDificultad}</span>
                    <span class="stat-label">Menciones en menor dificultad</span>
                    <span class="stat-value">${d.menorDificultad}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-icon" aria-hidden="true">${PANEL_ICONS.mediaDificultad}</span>
                    <span class="stat-label">Promedio de dificultad (${d.totalEncuestasAsociadas} enc.)</span>
                    ${mediaGeneralHtml}
                </div>
                <div class="stat-row">
                    <span class="stat-icon" aria-hidden="true">${PANEL_ICONS.mediaDificultad}</span>
                    <span class="stat-label">Promedio en mayor dificultad</span>
                    ${mediaMayorHtml}
                </div>
                <div class="difficulty-levels-row">
                    <div class="difficulty-levels-header">
                        <span>Distribución por niveles (Escala 1 a 5)</span>
                        <span>n = ${d.totalEncuestasAsociadas}</span>
                    </div>
                    <div class="difficulty-levels-grid">
                        ${levelsHtml}
                    </div>
                </div>
            `;
        } else {
            const mayorHtml = (d.mayorDificultad !== null && d.mayorDificultad !== undefined)
                ? `<span class="stat-value">${d.mayorDificultad}</span>`
                : `<span class="stat-value is-unavailable">Sin datos</span>`;

            const menorHtml = (d.menorDificultad !== null && d.menorDificultad !== undefined)
                ? `<span class="stat-value">${d.menorDificultad}</span>`
                : `<span class="stat-value is-unavailable">Sin datos</span>`;

            const mediaHtml = (d.mediaDificultad !== null && d.mediaDificultad !== undefined)
                ? `<span class="stat-value">${d.mediaDificultad.toFixed(2).replace(".", ",")}</span>`
                : `<span class="stat-value is-unavailable">Sin datos</span>`;

            this.difficultyStatsEl.innerHTML = `
                <div class="stat-row">
                    <span class="stat-icon" aria-hidden="true">${PANEL_ICONS.mayorDificultad}</span>
                    <span class="stat-label">Veces en mayor dificultad</span>
                    ${mayorHtml}
                </div>
                <div class="stat-row">
                    <span class="stat-icon" aria-hidden="true">${PANEL_ICONS.menorDificultad}</span>
                    <span class="stat-label">Veces en menor dificultad</span>
                    ${menorHtml}
                </div>
                <div class="stat-row">
                    <span class="stat-icon" aria-hidden="true">${PANEL_ICONS.mediaDificultad}</span>
                    <span class="stat-label">Media de dificultad percibida</span>
                    ${mediaHtml}
                </div>
            `;
        }

        const urbanItems = [
            { icon: PANEL_ICONS.veredas, label: "Estado de calles y veredas", data: u.estadoCallesVeredas },
            { icon: PANEL_ICONS.cruces, label: "Cruces y orientación", data: u.crucesOrientacion },
            { icon: PANEL_ICONS.ruido, label: "Ruido", data: u.ruido },
            { icon: PANEL_ICONS.iluminacion, label: "Iluminación", data: u.iluminacion },
            { icon: PANEL_ICONS.descanso, label: "Espacios de descanso", data: u.espaciosDescanso }
        ];

        this.urbanStatsEl.innerHTML = urbanItems
            .map((item) => {
                if (!item.data) {
                    return `
                        <div class="stat-row">
                            <span class="stat-icon" aria-hidden="true">${item.icon}</span>
                            <span class="stat-label">${item.label}</span>
                            <span class="stat-value is-unavailable">Sin datos suficientes</span>
                        </div>
                    `;
                }
                const si = item.data.si;
                const no = item.data.no;
                const hasPct = typeof item.data.pctSi === "number";
                const pctSiHtml = hasPct ? `<span class="yn-pct">(${item.data.pctSi.toFixed(0)}%)</span>` : "";
                const pctNoHtml = hasPct ? `<span class="yn-pct">(${item.data.pctNo.toFixed(0)}%)</span>` : "";

                return `
                    <div class="stat-row">
                        <span class="stat-icon" aria-hidden="true">${item.icon}</span>
                        <span class="stat-label">${item.label}</span>
                        <span class="stat-yesno">
                            <span class="yn-pill yn-yes ${si > 0 ? "has-yes" : ""}">Sí: <strong>${si}</strong>${pctSiHtml}</span>
                            <span class="yn-pill yn-no">No: <strong>${no}</strong>${pctNoHtml}</span>
                        </span>
                    </div>
                `;
            })
            .join("");
    }

    renderComments(details) {
        const negList = details.comentariosNegativos || [];
        const posList = details.comentariosPositivos || [];
        const mixList = details.comentariosMixtos || [];

        if (negList.length === 0) {
            this.commentsNegEl.innerHTML = `<div class="comments-empty">No hay comentarios negativos específicos registrados para esta calle.</div>`;
        } else {
            this.commentsNegEl.innerHTML = negList
                .map((text) => `<article class="comment-card comment-neg">“${text}”</article>`)
                .join("");
        }

        if (posList.length === 0) {
            this.commentsPosEl.innerHTML = `<div class="comments-empty">No hay comentarios positivos específicos registrados para esta calle.</div>`;
        } else {
            this.commentsPosEl.innerHTML = posList
                .map((text) => `<article class="comment-card comment-pos">“${text}”</article>`)
                .join("");
        }

        if (this.commentsMixWrapEl && this.commentsMixEl) {
            if (details.isValparaisoSurvey && mixList.length > 0) {
                this.commentsMixWrapEl.style.display = "flex";
                this.commentsMixEl.innerHTML = mixList
                    .map((text) => `<article class="comment-card comment-mix">${text}</article>`)
                    .join("");
            } else {
                this.commentsMixWrapEl.style.display = "none";
                this.commentsMixEl.innerHTML = "";
            }
        }
    }

    renderSecondaryMetadata(details) {
        const aspects = details.otrosAspectos || [];
        const emotions = details.emociones || [];

        const getCtxClass = (ctx) => {
            if (ctx === "Mayor") return "ctx-mayor";
            if (ctx === "Menor") return "ctx-menor";
            if (ctx === "Cruce") return "ctx-cruce";
            return "ctx-general";
        };

        if (aspects.length === 0) {
            this.otherAspectsEl.innerHTML = `<span class="comments-empty">Sin observaciones adicionales registradas</span>`;
        } else {
            this.otherAspectsEl.innerHTML = aspects
                .map((item) => `
                    <span class="meta-tag">
                        <span>${item.texto}</span>
                        <span class="meta-tag-ctx ${getCtxClass(item.contexto)}">${item.contexto}</span>
                    </span>
                `)
                .join("");
        }

        if (emotions.length === 0) {
            this.emotionsEl.innerHTML = `<span class="comments-empty">Sin emociones registradas</span>`;
        } else {
            this.emotionsEl.innerHTML = emotions
                .map((item) => `
                    <span class="meta-tag">
                        <span>${item.texto}</span>
                        <span class="meta-tag-ctx ${getCtxClass(item.contexto)}">${item.contexto}</span>
                    </span>
                `)
                .join("");
        }
    }

    close(notifyCallback = true) {
        if (!this.isOpen) return;
        this.isOpen = false;
        this.currentBandId = null;

        this.panelEl.classList.remove("is-open");
        this.panelEl.setAttribute("aria-hidden", "true");

        if (notifyCallback && typeof this.onPanelCloseCallback === "function") {
            this.onPanelCloseCallback();
        }
    }
}

// ==========================================================
// 11. GESTOR DE INTERACCIÓN 3D, SELECCIÓN EXCLUSIVA Y CLIC
// ==========================================================

class BandInteractionManager {
    constructor(camera, domElement, initialBands, infoPanel, cameraController = null) {
        this.camera = camera;
        this.domElement = domElement;
        this.bands = initialBands || [];
        this.infoPanel = infoPanel;
        this.cameraController = cameraController;

        this.hoveredBand = null;
        this.selectedBand = null;
        this.isInfoPanelOpen = false;
        this.activePanelTab = "informacion";

        // Bloqueo temporal durante la transición cinematográfica entre modelos
        this.isTransitionLocked = false;

        this.bandAtPointerDown = null;
        this.returningLockedBand = null;
        this.hoverExitGraceElapsed = 0;
        this.pointerDownPos = { x: 0, y: 0 };

        this.raycaster = new THREE.Raycaster();
        this.pointerNDC = new THREE.Vector2(-999, -999);
        this.hasValidPointer = false;
        this.horizontalPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        this.planeHitPoint = new THREE.Vector3();

        this.bindEvents();
    }

    // Cambia el conjunto de bandas activas al alternar entre Buenos Aires y Valparaíso
    setActiveModelBands(newBands) {
        this.clearSelectedBand(true);
        this.releaseHoveredBand();
        this.returningLockedBand = null;
        this.bandAtPointerDown = null;
        this.bands = newBands || [];
    }

    setTransitionLocked(locked) {
        this.isTransitionLocked = locked;
        if (locked) {
            this.clearSelectedBand(true);
            this.releaseHoveredBand();
        }
    }

    updatePointerNDCFromEvent(e) {
        const rect = this.domElement.getBoundingClientRect();
        this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.hasValidPointer = true;
    }

    bindEvents() {
        this.domElement.addEventListener("pointermove", (e) => {
            this.updatePointerNDCFromEvent(e);
        });

        this.domElement.addEventListener("pointerleave", () => {
            this.hasValidPointer = false;
            this.releaseHoveredBand();
        });

        this.domElement.addEventListener("pointerdown", (e) => {
            if (e.button !== 0 || this.isTransitionLocked) return;
            this.updatePointerNDCFromEvent(e);
            this.pointerDownPos.x = e.clientX;
            this.pointerDownPos.y = e.clientY;
            this.bandAtPointerDown = this.hoveredBand || this.pickBandAtCurrentPointer();
        });

        this.domElement.addEventListener("pointerup", (e) => {
            if (e.button !== 0 || this.isTransitionLocked) return;
            const moveDist = Math.hypot(
                e.clientX - this.pointerDownPos.x,
                e.clientY - this.pointerDownPos.y
            );

            if (moveDist < 7) {
                this.updatePointerNDCFromEvent(e);
                this.handleSceneClick();
            }
            this.bandAtPointerDown = null;
        });
    }

    pickBandAtCurrentPointer() {
        if (!this.hasValidPointer || this.isTransitionLocked) return null;

        this.raycaster.setFromCamera(this.pointerNDC, this.camera);
        const enabledTargets = this.getEnabledRaycastTargets();
        if (enabledTargets.length === 0) return null;

        const hits = this.raycaster.intersectObjects(enabledTargets, false);
        if (hits.length === 0) return null;

        let bestBand = null;
        let minCenterlineDist = Infinity;

        for (let i = 0; i < hits.length; i++) {
            const candidateBand = hits[i].object.userData.band;
            if (!candidateBand || !candidateBand.isFilterEnabled) continue;

            const { absTransDist } = candidateBand.extractLocalCoordinates(hits[i].point);
            if (absTransDist < minCenterlineDist) {
                minCenterlineDist = absTransDist;
                bestBand = candidateBand;
            }
        }

        return bestBand;
    }

    handleSceneClick() {
        if (this.isTransitionLocked) return;

        const targetBand =
            this.hoveredBand ||
            this.bandAtPointerDown ||
            this.pickBandAtCurrentPointer();

        if (targetBand && targetBand.isFilterEnabled) {
            this.selectBand(targetBand);
        } else if (this.selectedBand) {
            this.clearSelectedBand(true);
        }
    }

    selectBand(band) {
        if (!band || !band.isFilterEnabled || this.isTransitionLocked) return;

        if (this.selectedBand && this.selectedBand !== band) {
            const previousBand = this.selectedBand;
            previousBand.setSelected(false);
            if (this.hoveredBand !== previousBand) {
                previousBand.onCursorLeave();
            }
        }

        this.selectedBand = band;
        this.hoveredBand = band;
        this.isInfoPanelOpen = true;
        this.activePanelTab = "informacion";

        // Centrar suavemente la cúspide del arco hacia el punto focal de la banda y su etiqueta
        if (band.label && band.config.length > 0) {
            const isH = band.config.orientation === "horizontal";
            const bandCenterU = isH ? band.config.position.x : band.config.position.z;
            const labelU = isH ? band.label.config.position.x : band.label.config.position.z;
            const focusU = THREE.MathUtils.lerp(bandCenterU, labelU, 0.35);
            const focusNormU = THREE.MathUtils.clamp(
                ((focusU - bandCenterU) / band.config.length) + 0.5,
                0.28,
                0.72
            );
            band.targetNormU = focusNormU;
        } else {
            band.targetNormU = 0.5;
        }
        band.targetLateral = 0;

        band.setSelected(true);
        this.infoPanel.openForBand(band, this.activePanelTab);

        if (this.cameraController) {
            this.cameraController.focusOnBand(band);
        }
    }

    clearSelectedBand(closePanelToo = false) {
        const hadSelectedBand = Boolean(this.selectedBand);

        if (this.selectedBand) {
            const prev = this.selectedBand;
            this.selectedBand = null;
            prev.setSelected(false);
            if (this.hoveredBand === prev) {
                this.hoveredBand = null;
            }
            prev.onCursorLeave();
            this.returningLockedBand = prev;
        }

        this.isInfoPanelOpen = false;
        this.domElement.classList.remove("is-hovering-band");

        if (hadSelectedBand && this.cameraController) {
            this.cameraController.clearBandFocus();
        }

        if (closePanelToo && this.infoPanel && this.infoPanel.isOpen) {
            this.infoPanel.close(false);
        }
    }

    onFilterCategoryChanged() {
        if (this.selectedBand && !this.selectedBand.isFilterEnabled) {
            this.clearSelectedBand(true);
        }
        if (this.hoveredBand && !this.hoveredBand.isFilterEnabled) {
            this.releaseHoveredBand();
        }
    }

    hasActiveBandInteraction() {
        return this.hoveredBand !== null || this.selectedBand !== null;
    }

    releaseHoveredBand() {
        if (this.hoveredBand) {
            const prevHover = this.hoveredBand;
            this.hoveredBand = null;
            this.hoverExitGraceElapsed = 0;
            this.returningLockedBand = prevHover;
            prevHover.onCursorLeave();
        }
        this.domElement.classList.remove("is-hovering-band");
    }

    isPointNearIntersection(worldPoint) {
        const halfBandW = SCENE_CONFIG.bandDefaults.width * 0.72;
        let nearH = false;
        let nearV = false;

        for (let i = 0; i < this.bands.length; i++) {
            const b = this.bands[i];
            if (b.config.orientation === "horizontal") {
                if (Math.abs(worldPoint.z - b.config.position.z) < halfBandW) nearH = true;
            } else {
                if (Math.abs(worldPoint.x - b.config.position.x) < halfBandW) nearV = true;
            }
        }
        return nearH && nearV;
    }

    getEnabledRaycastTargets() {
        const targets = [];
        for (let i = 0; i < this.bands.length; i++) {
            const b = this.bands[i];
            if (b.isFilterEnabled) {
                targets.push(b.mesh, b.restColliderMesh);
                if (b.volumeHitboxMesh) {
                    targets.push(b.volumeHitboxMesh);
                }
            }
        }
        return targets;
    }

    update(isDraggingCamera, dt = 0.016) {
        if (this.isTransitionLocked) {
            this.domElement.classList.remove("is-hovering-band");
            return;
        }

        if (this.selectedBand && !this.selectedBand.isFilterEnabled) {
            this.clearSelectedBand(true);
        }

        if (!this.hasValidPointer || isDraggingCamera) {
            this.releaseHoveredBand();
            return;
        }

        if (this.returningLockedBand && this.returningLockedBand.state === "IDLE") {
            this.returningLockedBand = null;
        }

        this.raycaster.setFromCamera(this.pointerNDC, this.camera);

        if (this.hoveredBand) {
            if (!this.hoveredBand.isFilterEnabled) {
                this.releaseHoveredBand();
                return;
            }

            const band = this.hoveredBand;
            const hoverTargets = [band.mesh, band.restColliderMesh];
            if (band.volumeHitboxMesh) {
                hoverTargets.push(band.volumeHitboxMesh);
            }
            const hoverHits = this.raycaster.intersectObjects(hoverTargets, false);

            const isHorizontal = band.config.orientation === "horizontal";
            const maxLong = band.config.length * 0.5;
            const maxTrans = band.config.width * 0.94;

            let stillInElasticCorridor = false;
            let bestCorridorPoint = null;
            let bestTransDiff = Infinity;

            // Muestrear múltiples planos a lo largo de la elevación de la banda y sus capas secundarias
            const candidatePlanesY = [
                0.0,
                band.currentElevation * 0.25,
                band.currentElevation * 0.55,
                band.currentElevation * 0.85
            ];
            for (let pIdx = 0; pIdx < candidatePlanesY.length; pIdx++) {
                this.horizontalPlane.constant = -candidatePlanesY[pIdx];
                if (this.raycaster.ray.intersectPlane(this.horizontalPlane, this.planeHitPoint)) {
                    const longDelta = isHorizontal
                        ? Math.abs(this.planeHitPoint.x - band.config.position.x)
                        : Math.abs(this.planeHitPoint.z - band.config.position.z);
                    const transCoord = isHorizontal
                        ? (this.planeHitPoint.z - band.config.position.z)
                        : (this.planeHitPoint.x - band.config.position.x);
                    const transDiff = Math.abs(transCoord - band.currentLateral * 0.5);

                    if (longDelta <= maxLong && transDiff <= maxTrans && transDiff < bestTransDiff) {
                        stillInElasticCorridor = true;
                        bestTransDiff = transDiff;
                        bestCorridorPoint = this.planeHitPoint.clone();
                    }
                }
            }

            if (hoverHits.length > 0 || stillInElasticCorridor) {
                this.hoverExitGraceElapsed = 0;
                const trackPoint = hoverHits.length > 0 ? hoverHits[0].point : bestCorridorPoint;
                band.onCursorHover(trackPoint);
                this.domElement.classList.add("is-hovering-band");
                return;
            }

            // Tolerancia temporal de salida (Sección 1.4) para evitar fluctuaciones mínimas del raycasting
            const graceLimit = SCENE_CONFIG.bandDefaults.hoverExitGraceDuration || 0.11;
            this.hoverExitGraceElapsed += dt;
            if (this.hoverExitGraceElapsed < graceLimit) {
                this.domElement.classList.add("is-hovering-band");
                return;
            }

            this.releaseHoveredBand();
        }

        const enabledTargets = this.getEnabledRaycastTargets();
        if (enabledTargets.length === 0) {
            this.domElement.classList.remove("is-hovering-band");
            return;
        }

        const hits = this.raycaster.intersectObjects(enabledTargets, false);
        if (hits.length === 0) {
            this.domElement.classList.remove("is-hovering-band");
            return;
        }

        let bestBand = null;
        let bestPoint = null;
        let minCenterlineDist = Infinity;

        for (let i = 0; i < hits.length; i++) {
            const candidateBand = hits[i].object.userData.band;
            if (!candidateBand || !candidateBand.isFilterEnabled) continue;

            const { absTransDist } = candidateBand.extractLocalCoordinates(hits[i].point);
            if (absTransDist < minCenterlineDist) {
                minCenterlineDist = absTransDist;
                bestBand = candidateBand;
                bestPoint = hits[i].point;
            }
        }

        if (!bestBand) return;

        if (this.returningLockedBand && this.returningLockedBand.state === "RETURNING") {
            if (bestBand !== this.returningLockedBand) {
                const returnProgress =
                    this.returningLockedBand.returnElapsed /
                    Math.max(0.1, this.returningLockedBand.config.returnDuration);

                const inIntersection = this.isPointNearIntersection(bestPoint);
                if (returnProgress < 0.30 || inIntersection) {
                    this.domElement.classList.remove("is-hovering-band");
                    return;
                }
            }
            this.returningLockedBand = null;
        }

        this.hoveredBand = bestBand;
        this.hoveredBand.onCursorHover(bestPoint);
        this.domElement.classList.add("is-hovering-band");
    }
}

// ==========================================================
// 12. CONTROLADOR DE FILTROS CROMÁTICOS (Multimodelo)
// ==========================================================

class ChromaticFilterController {
    constructor(models, interactionManager) {
        this.models = models;
        this.interactionManager = interactionManager;

        this.activeCategories = {
            green: true,
            yellow: true,
            red: true
        };

        this.checkboxes = {
            green: document.getElementById("filter-green"),
            yellow: document.getElementById("filter-yellow"),
            red: document.getElementById("filter-red")
        };

        this.bindEvents();
    }

    bindEvents() {
        Object.keys(this.checkboxes).forEach((catKey) => {
            const input = this.checkboxes[catKey];
            if (!input) return;

            input.addEventListener("change", () => {
                this.activeCategories[catKey] = input.checked;
                this.applyFiltersToAllModels();
            });
        });
    }

    applyFiltersToAllModels() {
        this.models.forEach((model) => {
            model.bands.forEach((band) => {
                const record = band.getDataRecord();
                if (!record) return;

                const isEnabled = record.dominantKeys.some((k) => this.activeCategories[k]);
                band.setFilterEnabled(isEnabled);
            });
        });

        if (this.interactionManager) {
            this.interactionManager.onFilterCategoryChanged();
        }
    }
}

// ==========================================================
// 13. CONTROLADOR DE CÁMARA ORBITAL, ENFOQUE DE BANDA Y TRANSICIÓN CINEMATOGRÁFICA
// ==========================================================

/**
 * Calcula el menor desplazamiento angular con signo entre dos ángulos en radianes.
 */
function computeShortestAngleDelta(fromAngle, toAngle) {
    const twoPi = Math.PI * 2;
    let delta = (toAngle - fromAngle) % twoPi;
    if (delta > Math.PI) delta -= twoPi;
    if (delta < -Math.PI) delta += twoPi;
    return delta;
}

/**
 * Calcula el objetivo 3D (target) y la perspectiva tipo isométrica óptima para enfocar una banda seleccionada,
 * permitiendo apreciar su color, etiqueta, volumen y todas sus bandas secundarias desplegadas (Sección 3).
 */
function computeSelectedBandCameraFocusPose(band, currentAzimuthAngle = 0.5) {
    const cfg = SCENE_CONFIG.camera;
    const pos = band.config.position;
    const isHorizontal = band.config.orientation === "horizontal";

    const lblPos = (band.label && band.label.config && band.label.config.position)
        ? band.label.config.position
        : pos;

    // Punto focal centrado en la banda seleccionada, ponderado suavemente hacia su etiqueta 3D
    const focusX = THREE.MathUtils.lerp(pos.x, lblPos.x, 0.35);
    const focusZ = THREE.MathUtils.lerp(pos.z, lblPos.z, 0.35);

    // Altura focal a media elevación de la montaña para encuadrar tanto la cumbre y su etiqueta como todas las capas secundarias inferiores
    const maxElev = band.config.maxElevation || SCENE_CONFIG.bandDefaults.maxElevation;
    const thickness = band.config.thickness || SCENE_CONFIG.bandDefaults.thickness;
    const focusY = (maxElev + thickness) * 0.47;

    // Distancia adaptada a la longitud y altura de montaña de la banda para no cortar las bandas secundarias ni perder contexto
    const focusRadius = THREE.MathUtils.clamp(
        (cfg.focusBaseRadius || 27.0) +
        band.config.length * (cfg.focusLengthRadiusFactor || 0.34) +
        maxElev * (cfg.focusElevationRadiusFactor || 0.36),
        cfg.focusMinRadius || 34.0,
        cfg.focusMaxRadius || 48.0
    );

    // Ángulo polar tipo isométrico (~61.9° respecto a +Y, ~28.1° sobre el plano horizontal)
    const focusPolarAngle = THREE.MathUtils.clamp(
        cfg.focusPolarAngle || 1.08,
        cfg.minPolarAngle,
        cfg.maxPolarAngle
    );

    // Candidatos de ángulo azimutal tipo isométrico que muestran de perfil oblicuo las capas secundarias y la etiqueta
    let candidateAzimuths;
    if (isHorizontal) {
        if (focusX < -4.0) {
            candidateAzimuths = [0.44, -0.38];
        } else if (focusX > 4.0) {
            candidateAzimuths = [-0.44, 0.38];
        } else {
            candidateAzimuths = [0.46, -0.46];
        }
    } else {
        if (focusX < -2.0) {
            candidateAzimuths = [0.94, -0.82];
        } else if (focusX > 2.0) {
            candidateAzimuths = [-0.94, 0.82];
        } else {
            candidateAzimuths = [0.92, -0.92];
        }
    }

    let bestTargetAzimuth = currentAzimuthAngle + computeShortestAngleDelta(currentAzimuthAngle, candidateAzimuths[0]);
    let minAbsDelta = Math.abs(bestTargetAzimuth - currentAzimuthAngle);

    for (let i = 1; i < candidateAzimuths.length; i++) {
        const candidate = currentAzimuthAngle + computeShortestAngleDelta(currentAzimuthAngle, candidateAzimuths[i]);
        const absDelta = Math.abs(candidate - currentAzimuthAngle);
        if (absDelta < minAbsDelta * 0.82) {
            minAbsDelta = absDelta;
            bestTargetAzimuth = candidate;
        }
    }

    return {
        targetPosition: new THREE.Vector3(focusX, focusY, focusZ),
        focusRadius,
        focusPolarAngle,
        focusAzimuthAngle: bestTargetAzimuth
    };
}

class OrbitalCameraController {
    constructor(camera, domElement) {
        this.camera = camera;
        this.domElement = domElement;
        this.cfg = SCENE_CONFIG.camera;

        // Pivote orbital (target 3D de la cámara): (0,0,0) en vista general, o centro de la banda seleccionada
        this.orbitPivot = new THREE.Vector3(0, 0, 0);
        this.targetOrbitPivot = new THREE.Vector3(0, 0, 0);
        this.lookTargetOffset = new THREE.Vector3(0, 0, 0);
        this.target = new THREE.Vector3(0, 0, 0);

        this.isFocusedOnBand = false;
        this.focusedBand = null;

        this.radius = this.cfg.initialRadius;
        this.targetRadius = this.cfg.initialRadius;

        this.polarAngle = this.cfg.initialPolarAngle;
        this.targetPolarAngle = this.cfg.initialPolarAngle;

        this.azimuthAngle = this.cfg.initialAzimuthAngle;
        this.targetAzimuthAngle = this.cfg.initialAzimuthAngle;

        this.isPointerDown = false;
        this.isDragging = false;
        this.dragThresholdPx = 5;
        this.pointerDownPos = { x: 0, y: 0 };
        this.previousPointerPos = { x: 0, y: 0 };

        this.autoRotateBlend = 1.0;

        // Estado de transición cinematográfica entre modelos (Sección 3)
        this.transitionState = "NONE"; // 'NONE' | 'ASCENDING' | 'DESCENDING'
        this.transitionElapsed = 0;
        this.startTransAzimuth = 0;
        this.startTransPolar = 0;
        this.startTransRadius = 0;
        this.onHiddenSwapCallback = null;
        this.onTransitionCompleteCallback = null;

        this.bindEvents();
        this.updateCameraTransform();
    }

    bindEvents() {
        this.domElement.addEventListener("pointerdown", (e) => {
            if (e.button !== 0 || this.transitionState !== "NONE") return;
            this.isPointerDown = true;
            this.isDragging = false;
            this.pointerDownPos.x = e.clientX;
            this.pointerDownPos.y = e.clientY;
            this.previousPointerPos.x = e.clientX;
            this.previousPointerPos.y = e.clientY;
        });

        window.addEventListener("pointermove", (e) => {
            if (!this.isPointerDown || this.transitionState !== "NONE") return;

            if (!this.isDragging) {
                const distFromDown = Math.hypot(
                    e.clientX - this.pointerDownPos.x,
                    e.clientY - this.pointerDownPos.y
                );
                if (distFromDown < this.dragThresholdPx) return;
                this.isDragging = true;
                this.domElement.classList.add("is-dragging");
            }

            const dx = e.clientX - this.previousPointerPos.x;
            const dy = e.clientY - this.previousPointerPos.y;
            this.previousPointerPos.x = e.clientX;
            this.previousPointerPos.y = e.clientY;

            // El usuario conserva rotación orbital libre alrededor del target actual (banda seleccionada o modelo general)
            this.targetAzimuthAngle -= dx * this.cfg.dragSensitivity;
            this.targetPolarAngle = THREE.MathUtils.clamp(
                this.targetPolarAngle - dy * this.cfg.dragSensitivity,
                this.cfg.minPolarAngle,
                this.cfg.maxPolarAngle
            );
        });

        const endDrag = () => {
            this.isPointerDown = false;
            if (!this.isDragging) return;
            this.isDragging = false;
            this.domElement.classList.remove("is-dragging");
        };

        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);

        this.domElement.addEventListener(
            "wheel",
            (e) => {
                e.preventDefault();
                if (this.transitionState !== "NONE") return;
                this.targetRadius = THREE.MathUtils.clamp(
                    this.targetRadius + e.deltaY * 0.035,
                    this.cfg.minRadius,
                    this.cfg.maxRadius
                );
            },
            { passive: false }
        );
    }

    /**
     * Enfoca suavemente la cámara en la banda principal seleccionada desde una perspectiva
     * tridimensional tipo isométrica, manteniendo la libertad de rotación orbital alrededor de ella.
     */
    focusOnBand(band) {
        if (!band || this.transitionState !== "NONE") return;

        const focusPose = computeSelectedBandCameraFocusPose(band, this.azimuthAngle);
        this.isFocusedOnBand = true;
        this.focusedBand = band;

        this.targetOrbitPivot.copy(focusPose.targetPosition);
        this.targetRadius = focusPose.focusRadius;
        this.targetPolarAngle = focusPose.focusPolarAngle;
        this.targetAzimuthAngle = focusPose.focusAzimuthAngle;
    }

    /**
     * Regresa suavemente la cámara y su target al comportamiento general del modelo al deseleccionar la banda.
     */
    clearBandFocus() {
        this.isFocusedOnBand = false;
        this.focusedBand = null;
        this.targetOrbitPivot.set(0, 0, 0);

        if (this.transitionState === "NONE") {
            this.targetPolarAngle = this.cfg.initialPolarAngle;
            this.targetRadius = this.cfg.initialRadius;
        }
    }

    // Inicia la transición cinematográfica en dos fases (Ascenso a contrapicado -> Cambio -> Descenso a picado)
    startModelTransition(onHiddenSwap, onComplete) {
        if (this.transitionState !== "NONE") return;

        this.isPointerDown = false;
        this.isDragging = false;
        this.domElement.classList.remove("is-dragging");

        this.isFocusedOnBand = false;
        this.focusedBand = null;
        this.orbitPivot.set(0, 0, 0);
        this.targetOrbitPivot.set(0, 0, 0);
        this.lookTargetOffset.set(0, 0, 0);

        this.transitionState = "ASCENDING";
        this.transitionElapsed = 0;

        this.startTransAzimuth = this.azimuthAngle;
        this.startTransPolar = this.polarAngle;
        this.startTransRadius = this.radius;

        this.onHiddenSwapCallback = onHiddenSwap;
        this.onTransitionCompleteCallback = onComplete;
    }

    update(dt, isBandInteractionActive) {
        // 1. Transición cinematográfica entre modelos
        if (this.transitionState === "ASCENDING") {
            this.transitionElapsed += dt;
            const dur1 = this.cfg.transitionAscentDuration;
            const t = Math.min(1.0, this.transitionElapsed / dur1);
            const easeIn = t * t * (2.2 - 1.2 * t);

            this.azimuthAngle = this.startTransAzimuth + easeIn * 0.56;
            this.polarAngle = THREE.MathUtils.lerp(this.startTransPolar, 0.72, easeIn);
            this.radius = THREE.MathUtils.lerp(this.startTransRadius, this.cfg.initialRadius * 1.05, easeIn);
            this.orbitPivot.set(0, 0, 0);
            this.lookTargetOffset.set(0, easeIn * 124.0, 0);

            this.updateCameraTransform();

            if (t >= 1.0) {
                if (typeof this.onHiddenSwapCallback === "function") {
                    this.onHiddenSwapCallback();
                }
                this.transitionState = "DESCENDING";
                this.transitionElapsed = 0;
                this.startTransAzimuth = this.azimuthAngle;
            }
            return;
        }

        if (this.transitionState === "DESCENDING") {
            this.transitionElapsed += dt;
            const dur2 = this.cfg.transitionDescentDuration;
            const t = Math.min(1.0, this.transitionElapsed / dur2);
            const easeOut = 1 - Math.pow(1 - t, 3.0);

            this.azimuthAngle = this.startTransAzimuth + easeOut * 0.56;
            this.polarAngle = THREE.MathUtils.lerp(0.72, this.cfg.initialPolarAngle, easeOut);
            this.radius = THREE.MathUtils.lerp(this.cfg.initialRadius * 1.05, this.cfg.initialRadius, easeOut);
            this.orbitPivot.set(0, 0, 0);
            this.lookTargetOffset.set(0, (1.0 - easeOut) * 124.0, 0);

            this.targetAzimuthAngle = this.azimuthAngle;
            this.targetPolarAngle = this.polarAngle;
            this.targetRadius = this.radius;

            this.updateCameraTransform();

            if (t >= 1.0) {
                this.orbitPivot.set(0, 0, 0);
                this.targetOrbitPivot.set(0, 0, 0);
                this.lookTargetOffset.set(0, 0, 0);
                this.transitionState = "NONE";
                this.autoRotateBlend = 0.25;
                this.updateCameraTransform();

                if (typeof this.onTransitionCompleteCallback === "function") {
                    this.onTransitionCompleteCallback();
                }
            }
            return;
        }

        // 2. Comportamiento orbital (en vista general o enfocado en una banda seleccionada)
        if (this.isDragging) {
            this.autoRotateBlend = 0;
        } else if (isBandInteractionActive || this.isFocusedOnBand) {
            const decel = 1 - Math.exp(-this.cfg.pauseDecelSpeed * dt);
            this.autoRotateBlend = THREE.MathUtils.lerp(this.autoRotateBlend, 0.0, decel);
        } else {
            const accel = 1 - Math.exp(-this.cfg.resumeAccelSpeed * dt);
            this.autoRotateBlend = THREE.MathUtils.lerp(this.autoRotateBlend, 1.0, accel);
        }

        if (!this.isDragging && !this.isFocusedOnBand) {
            this.targetAzimuthAngle += this.cfg.autoRotateSpeed * this.autoRotateBlend * dt;
        }

        const smooth = 1 - Math.exp(-this.cfg.dampingFactor * dt);
        const pivotSmooth = 1 - Math.exp(-(this.cfg.pivotDampingFactor || 7.5) * dt);

        this.azimuthAngle = THREE.MathUtils.lerp(this.azimuthAngle, this.targetAzimuthAngle, smooth);
        this.polarAngle = THREE.MathUtils.lerp(this.polarAngle, this.targetPolarAngle, smooth);
        this.radius = THREE.MathUtils.lerp(this.radius, this.targetRadius, smooth);
        this.orbitPivot.lerp(this.targetOrbitPivot, pivotSmooth);
        this.lookTargetOffset.set(0, 0, 0);

        this.updateCameraTransform();
    }

    updateCameraTransform() {
        const sinPhi = Math.sin(this.polarAngle);
        const cosPhi = Math.cos(this.polarAngle);
        const sinTheta = Math.sin(this.azimuthAngle);
        const cosTheta = Math.cos(this.azimuthAngle);

        this.camera.position.set(
            this.orbitPivot.x + this.radius * sinPhi * sinTheta,
            this.orbitPivot.y + this.radius * cosPhi,
            this.orbitPivot.z + this.radius * sinPhi * cosTheta
        );

        this.target.copy(this.orbitPivot).add(this.lookTargetOffset);
        this.camera.lookAt(this.target);
    }
}

// ==========================================================
// 14. REGISTRO GLOBAL Y API MULTIMODELO
// ==========================================================

/**
 * Garantiza que el contenedor del menú de filtros cromáticos mantenga exactamente
 * las mismas dimensiones, ancho, altura y posición al alternar entre modelos (Sección 5).
 */
function enforceUniformFilterMenuDimensions() {
    const filterSection = document.querySelector(".chromatic-filters");
    if (!filterSection) return null;

    const isMobile = window.innerWidth <= 820;
    const fixedWidth = isMobile
        ? `${Math.min(268, Math.max(200, window.innerWidth - 35))}px`
        : "268px";

    filterSection.style.width = fixedWidth;
    filterSection.style.minWidth = fixedWidth;
    filterSection.style.maxWidth = fixedWidth;
    filterSection.style.flexShrink = "0";
    filterSection.style.alignSelf = "flex-start";

    const rect = filterSection.getBoundingClientRect();
    return {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        top: Math.round(rect.top),
        left: Math.round(rect.left)
    };
}

const SCENE_REGISTRY = {
    activeModelKey: "buenos-aires",
    models: {},
    backgroundSystem: null,
    infoPanel: null,
    filterController: null,
    interactionManager: null,
    cameraController: null,
    compositionModule: {
        computeGlobalBandTotalScale,
        computeGlobalDominantCategoryScale,
        determineBandPredominantColor,
        getPredominantColorResponseCount,
        computeBandWaveAmplitude,
        computeBandWaveSpeedAndProfile,
        computeBandHorizontalMicroOscillationParams,
        computeBandWaveParameters,
        computePrincipalBandHeight,
        computeSingleColorIntensity,
        adjustLowResponseChromaticIntensity,
        computeProportionalChromaticMix,
        orderSecondaryColorGroups,
        distributeSecondaryBands,
        computeSelectedBandCameraFocusPose,
        createInfiniteReferenceSurface,
        PixelatedSerpentineBackground3D,
        enforceUniformFilterMenuDimensions
    },

    getActiveModel() {
        return this.models[this.activeModelKey] || null;
    },
    getBand(id) {
        const active = this.getActiveModel();
        return (active && active.bandsById.get(id)) || null;
    },
    getBandLabel(id) {
        const active = this.getActiveModel();
        return (active && active.bandLabelsById.get(id)) || null;
    },
    getDataRecord(id) {
        const active = this.getActiveModel();
        return active ? active.dataEngine.getRecord(id) : null;
    }
};

window.SCENE_REGISTRY = SCENE_REGISTRY;

// ==========================================================
// 15. INICIALIZACIÓN, ALTERNANCIA DE MODELOS Y RENDERIZADO
// ==========================================================

function initInteractiveScene() {
    const container = document.getElementById("scene-container");
    const switchBtn = document.getElementById("model-switch-btn");
    const switchLabel = document.getElementById("model-switch-label");
    const geoCityEl = document.getElementById("geo-city-label");
    const geoNeighborhoodEl = document.getElementById("geo-neighborhood-label");

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        SCENE_CONFIG.camera.fov,
        window.innerWidth / window.innerHeight,
        SCENE_CONFIG.camera.near,
        SCENE_CONFIG.camera.far
    );

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.94);
    dirLight.position.set(18, 44, 26);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 10;
    dirLight.shadow.camera.far = 120;
    dirLight.shadow.camera.left = -32;
    dirLight.shadow.camera.right = 32;
    dirLight.shadow.camera.top = 32;
    dirLight.shadow.camera.bottom = -32;
    dirLight.shadow.bias = -0.0008;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x9fb3c8, 0.34);
    rimLight.position.set(-24, 20, -22);
    scene.add(rimLight);

    // 1. Construir fondo animado pixelizado y ambos modelos 3D de manera independiente, precompilándolos en GPU
    const backgroundSystem = new PixelatedSerpentineBackground3D(scene, "buenos-aires");
    const buenosAiresModel = createBuenosAiresModel(scene);
    const valparaisoModel = createValparaisoModel(scene);

    SCENE_REGISTRY.backgroundSystem = backgroundSystem;
    SCENE_REGISTRY.models["buenos-aires"] = buenosAiresModel;
    SCENE_REGISTRY.models["valparaiso"] = valparaisoModel;
    SCENE_REGISTRY.activeModelKey = "buenos-aires";

    // Precompilar shaders de ambos modelos para garantizar cambio instantáneo sin tirones
    valparaisoModel.rootGroup.visible = true;
    renderer.compile(scene, camera);
    valparaisoModel.rootGroup.visible = false;
    buenosAiresModel.rootGroup.visible = true;

    // 2. Actualizar texturas de texto 3D de ambos modelos una vez cargada la fuente Poppins
    let fontsReadyResolved = false;
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            fontsReadyResolved = true;
            [buenosAiresModel, valparaisoModel].forEach((mdl) => {
                mdl.bandLabelsById.forEach((label) => label.rebuildFontTextures());
            });
        });
    } else {
        fontsReadyResolved = true;
    }

    // 3. Inicializar panel de información, cámara, interacción y filtros cromáticos
    let interactionManager = null;

    const infoPanel = new StreetInfoPanelController(() => {
        if (interactionManager) {
            interactionManager.clearSelectedBand(false);
        }
    });

    const cameraController = new OrbitalCameraController(camera, renderer.domElement);
    interactionManager = new BandInteractionManager(
        camera,
        renderer.domElement,
        buenosAiresModel.bands,
        infoPanel,
        cameraController
    );
    const filterController = new ChromaticFilterController(
        [buenosAiresModel, valparaisoModel],
        interactionManager
    );
    enforceUniformFilterMenuDimensions();

    SCENE_REGISTRY.infoPanel = infoPanel;
    SCENE_REGISTRY.interactionManager = interactionManager;
    SCENE_REGISTRY.filterController = filterController;
    SCENE_REGISTRY.cameraController = cameraController;

    // 4. Lógica del botón flotante superior para alternar entre Buenos Aires y Valparaíso
    if (switchBtn) {
        switchBtn.addEventListener("click", () => {
            if (cameraController.transitionState !== "NONE") return;

            const targetKey = SCENE_REGISTRY.activeModelKey === "buenos-aires"
                ? "valparaiso"
                : "buenos-aires";

            const outgoingModel = SCENE_REGISTRY.getActiveModel();
            const incomingModel = SCENE_REGISTRY.models[targetKey];
            if (!incomingModel) return;

            // Bloquear interacciones, iniciar transición cromática del fondo pixelizado y cerrar panel activo antes del ascenso
            switchBtn.disabled = true;
            interactionManager.setTransitionLocked(true);
            backgroundSystem.setTargetModel(targetKey);

            cameraController.startModelTransition(
                // Callback ejecutado cuando el mapa está 100% fuera del campo de visión (en ángulo contrapicado)
                () => {
                    outgoingModel.rootGroup.visible = false;
                    outgoingModel.bands.forEach((b) => b.resetToRest());

                    // Asegurar que las bandas, etiquetas y filtros del nuevo modelo estén 100% listos antes del descenso
                    filterController.applyFiltersToAllModels();
                    incomingModel.bands.forEach((b) => {
                        b.resetToRest();
                        if (b.label) b.label.updateTransform(camera, 0);
                    });
                    if (fontsReadyResolved) {
                        incomingModel.bandLabelsById.forEach((lbl) => lbl.refreshChromaticColors());
                    }

                    incomingModel.rootGroup.visible = true;
                    SCENE_REGISTRY.activeModelKey = targetKey;
                    interactionManager.setActiveModelBands(incomingModel.bands);

                    // Actualizar identidad geográfica y etiqueta del botón conservando dimensiones uniformes del menú de filtros
                    if (geoCityEl) geoCityEl.textContent = incomingModel.city;
                    if (geoNeighborhoodEl) geoNeighborhoodEl.textContent = incomingModel.neighborhood;
                    if (switchLabel) switchLabel.textContent = incomingModel.switchButtonText;
                    enforceUniformFilterMenuDimensions();
                },
                // Callback ejecutado cuando la cámara finaliza el descenso y recupera el ángulo picado
                () => {
                    interactionManager.setTransitionLocked(false);
                    switchBtn.disabled = false;

                    // Reproducir el reflejo de luz tipo vidrio sobre toda la superficie del nuevo modelo
                    incomingModel.triggerSurfaceReflection();
                }
            );
        });
    }

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        backgroundSystem.onResize();
        enforceUniformFilterMenuDimensions();
    });

    let lastTime = performance.now();

    function animate(now) {
        requestAnimationFrame(animate);

        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;

        const activeModel = SCENE_REGISTRY.getActiveModel();

        backgroundSystem.update(dt);
        interactionManager.update(cameraController.isDragging, dt);
        cameraController.update(dt, interactionManager.hasActiveBandInteraction());

        if (activeModel) {
            let anyFilterTransition = false;
            const activeBands = activeModel.bands;

            for (let i = 0; i < activeBands.length; i++) {
                const b = activeBands[i];
                const targetVis = b.isFilterEnabled ? 1.0 : 0.0;
                if (Math.abs(b.filterVisibility - targetVis) > 0.001) {
                    anyFilterTransition = true;
                }
                b.update(dt, camera);
            }

            if (anyFilterTransition) {
                for (let i = 0; i < activeBands.length; i++) {
                    activeBands[i].applyVertexChromaticProfile();
                }
            }

            activeModel.surfaceReflection.update(dt);
        }

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener("DOMContentLoaded", initInteractiveScene);
