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
            expansionMultiplier: 2.65,
            majorGridStep: 10.0,
            minorGridSubdivisions: 4,
            surfaceColor: 0x151715,
            valparaisoSurfaceColor: 0x171515,
            majorLineColor: 0x565d68,
            minorLineColor: 0x33373e,
            axisLineColor: 0x68707e,
            coreOpacity: 0.98,
            majorLineOpacity: 0.0,
            minorLineOpacity: 0.0,
            fadeStartFactor: 0.94,
            surfaceFadeEndFactor: 1.68,
            fadeEndFactor: 1.74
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
        introEndRadius: 75,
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
        initialHeight: 0.48,
        hoverHeight: 1.72,
        separation: 0.28,
        textSize: 1.34,
        hoverScale: 1.40,
        orientationInDuration: 0.24,
        orientationOutDuration: 0.76,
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
        difficultyStats: {
            mayorDificultad: 9,
            menorDificultad: 1,
            mediaDificultad: 2.11,
            distribucionNiveles: [
                { nivel: 1, count: 4 },
                { nivel: 2, count: 2 },
                { nivel: 3, count: 1 },
                { nivel: 4, count: 2 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 5,
            menorDificultad: 5,
            mediaDificultad: 2.60,
            distribucionNiveles: [
                { nivel: 1, count: 1 },
                { nivel: 2, count: 2 },
                { nivel: 3, count: 0 },
                { nivel: 4, count: 2 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 4,
            menorDificultad: 5,
            mediaDificultad: 1.00,
            distribucionNiveles: [
                { nivel: 1, count: 4 },
                { nivel: 2, count: 0 },
                { nivel: 3, count: 0 },
                { nivel: 4, count: 0 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 4,
            menorDificultad: 1,
            mediaDificultad: 2.00,
            distribucionNiveles: [
                { nivel: 1, count: 1 },
                { nivel: 2, count: 2 },
                { nivel: 3, count: 1 },
                { nivel: 4, count: 0 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 3,
            menorDificultad: 12,
            mediaDificultad: 1.33,
            distribucionNiveles: [
                { nivel: 1, count: 2 },
                { nivel: 2, count: 1 },
                { nivel: 3, count: 0 },
                { nivel: 4, count: 0 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 3,
            menorDificultad: 2,
            mediaDificultad: 2.33,
            distribucionNiveles: [
                { nivel: 1, count: 0 },
                { nivel: 2, count: 2 },
                { nivel: 3, count: 1 },
                { nivel: 4, count: 0 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 3,
            menorDificultad: 5,
            mediaDificultad: 1.00,
            distribucionNiveles: [
                { nivel: 1, count: 3 },
                { nivel: 2, count: 0 },
                { nivel: 3, count: 0 },
                { nivel: 4, count: 0 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 0,
            menorDificultad: 11,
            mediaDificultad: null,
            distribucionNiveles: [
                { nivel: 1, count: 0 },
                { nivel: 2, count: 0 },
                { nivel: 3, count: 0 },
                { nivel: 4, count: 0 },
                { nivel: 5, count: 0 }
            ]
        },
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
        difficultyStats: {
            mayorDificultad: 0,
            menorDificultad: 10,
            mediaDificultad: null,
            distribucionNiveles: [
                { nivel: 1, count: 0 },
                { nivel: 2, count: 0 },
                { nivel: 3, count: 0 },
                { nivel: 4, count: 0 },
                { nivel: 5, count: 0 }
            ]
        },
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

// Registros de filas de la tabla original de encuestas de Barrio de San Nicolás (Buenos Aires),
// correspondientes al rango F1–F39 referenciado en los datos de origen (39 filas en total; 38 IDs citados
// directamente en las 9 calles principales, con F20 sin asignación directa a una de esas calles).
const BUENOS_AIRES_SURVEY_ROW_IDS = Array.from({ length: 39 }, (_, idx) => `F${idx + 1}`);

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
        customGeom: { x: -19.95, z: -15.0, length: 7.3, width: 2.1, labelOffsetX: -1.45 }
    },
    {
        id: "valpo-banda-prat-sotomayor-serrano",
        type: "horizontal",
        name: "Sotomayor",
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
        customGeom: { x: 8.05, z: -15.0, length: 31.1, width: 2.1, labelOffsetX: -10.9 }
    },
    {
        id: "valpo-banda-cochrane",
        type: "horizontal",
        name: "Cochrane",
        labelText: "Cochrane",
        green: 1,
        yellow: 7,
        red: 20,
        customGeom: { x: 0.0, z: -5.0, length: 47.2, width: 2.1, labelOffsetX: -2.85 }
    },
    {
        id: "valpo-banda-blanco",
        type: "horizontal",
        name: "Blanco",
        labelText: "Blanco",
        green: 1,
        yellow: 7,
        red: 15,
        customGeom: { x: 0.0, z: 5.0, length: 47.2, width: 2.1, labelOffsetX: -2.85 }
    },
    {
        id: "valpo-banda-errazuriz",
        type: "horizontal",
        name: "Errázuriz",
        labelText: "Errázuriz",
        green: 11,
        yellow: 8,
        red: 2,
        customGeom: { x: 0.0, z: 15.0, length: 47.2, width: 2.1, labelOffsetX: -2.85 }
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
        customGeom: { x: 1.8, z: 0.0, length: 30.0, width: 1.35, labelOffsetZ: 10.0, textSizeScale: 0.78 }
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
        customGeom: { x: 12.1, z: -5.0, length: 20.0, width: 1.35, labelOffsetZ: -5.0, textSizeScale: 0.78 }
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
 * Devuelve los grupos de colores activos (> 0 menciones) en orden vertical fijo de arriba hacia abajo:
 * 1. Verde (posición superior, debajo de la banda principal)
 * 2. Amarillo (posición intermedia)
 * 3. Rojo (posición inferior, más cercana a la superficie)
 * Si una categoría tiene 0 menciones, se omite sin generar bandas secundarias para ese color.
 */
function orderSecondaryColorGroups(counts) {
    return [
        { key: "green", label: "Verde", count: Math.max(0, Number(counts.green) || 0) },
        { key: "yellow", label: "Amarillo", count: Math.max(0, Number(counts.yellow) || 0) },
        { key: "red", label: "Rojo", count: Math.max(0, Number(counts.red) || 0) }
    ].filter((item) => item.count > 0);
}

/**
 * Calcula la distribución de hasta 9 bandas secundarias manteniendo el orden vertical fijo
 * de arriba hacia abajo: 1. Verde -> 2. Amarillo -> 3. Rojo (Sección 6).
 * - Si total <= 9: representación exacta 1 a 1 (cada respuesta genera 1 banda secundaria).
 * - Si total > 9: distribuye exactamente 9 bandas de forma proporcional (Método de Restos Mayores
 *   con garantía de mínimo 1 banda para cada color presente con respuestas > 0), conservando
 *   siempre el orden vertical fijo Verde -> Amarillo -> Rojo.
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
        // Representación 1:1 exacta cuando el total es <= 9, en orden fijo Verde -> Amarillo -> Rojo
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

            let candidateOrder = [...quotas].sort((a, b) => {
                if (Math.abs(b.remainder - a.remainder) > 1e-6) {
                    return b.remainder - a.remainder;
                }
                if (b.count !== a.count) {
                    return b.count - a.count;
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

        // Garantizar coherencia proporcional entre cualquier par de grupos sin alterar su orden fijo (Verde -> Amarillo -> Rojo)
        for (let i = 0; i < quotas.length; i++) {
            for (let j = 0; j < quotas.length; j++) {
                if (quotas[i].count > quotas[j].count && quotas[i].allocatedBands < quotas[j].allocatedBands) {
                    const temp = quotas[i].allocatedBands;
                    quotas[i].allocatedBands = quotas[j].allocatedBands;
                    quotas[j].allocatedBands = temp;
                }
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
    const lineArray = Array.isArray(lines) ? lines : [lines];
    const {
        color = "#94a3b8",
        fontWeight = "600",
        italic = false,
        canvasW = 512,
        canvasH = lineArray.length >= 3 ? 384 : 160,
        fontSize = lineArray.length >= 3 ? 82 : 38,
        lineHeight = Math.round((lineArray.length >= 3 ? 82 : 38) * 1.16)
    } = options;

    const aspect = canvasW / canvasH;

    const canvas = document.createElement("canvas");
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvasW, canvasH);
    const stylePrefix = italic ? "italic " : "";
    ctx.font = `${stylePrefix}${fontWeight} ${fontSize}px "Poppins", "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;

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
        this.bloomMesh.raycast = () => {};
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
        this.outlineMesh.raycast = () => {};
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
        this.textMesh.raycast = () => {};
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

        // En estado normal (orientationBlend = 0), mantener la posición de reposo configurada.
        // En hover o selección (orientationBlend -> 1), desplazar suavemente el nombre hacia el centro
        // geométrico longitudinal y transversal de su propia banda (Sección 3).
        const restLongCoord = isHorizontal ? this.config.position.x : this.config.position.z;
        const bandCenterLongCoord = isHorizontal ? band.config.position.x : band.config.position.z;
        const sampleCoord = THREE.MathUtils.lerp(restLongCoord, bandCenterLongCoord, orientationBlend);

        const { elevationAtPoint, lateralAtPoint } = band.getDisplacementAtCoordinate(sampleCoord);

        // Asegurar que la etiqueta quede siempre por encima de la altura propia de la banda
        // y de cualquier banda perpendicular que cruce en la posición actual del texto
        let localSurfaceHeight = band.config.thickness;
        if (band.perpendicularBands && band.perpendicularBands.length > 0) {
            for (let i = 0; i < band.perpendicularBands.length; i++) {
                const perp = band.perpendicularBands[i];
                if (!band.doesPerpendicularBandIntersect(perp)) continue;
                const perpCoord = isHorizontal ? perp.config.position.x : perp.config.position.z;
                if (Math.abs(sampleCoord - perpCoord) <= (perp.config.width * 0.85 + this.config.textSize * 0.9)) {
                    const perpSampleCoord = isHorizontal ? band.config.position.z : band.config.position.x;
                    const perpWaveDisp = perp.getDisplacementAtCoordinate(perpSampleCoord).elevationAtPoint;
                    localSurfaceHeight = Math.max(
                        localSurfaceHeight,
                        perp.config.thickness + Math.max(0, perpWaveDisp - elevationAtPoint)
                    );
                }
            }
        }

        const baseTopY = localSurfaceHeight + this.config.separation;
        const restY = Math.max(baseTopY, this.config.initialHeight);
        const extraHoverY = this.config.hoverHeight * orientationBlend;

        const bandTransverseCenter = isHorizontal ? band.config.position.z : band.config.position.x;
        const restTransverseCoord = isHorizontal ? this.config.position.z : this.config.position.x;
        const activeTransverseCoord = THREE.MathUtils.lerp(restTransverseCoord, bandTransverseCenter, orientationBlend);

        const worldX = isHorizontal
            ? sampleCoord
            : activeTransverseCoord + lateralAtPoint;

        const worldZ = isHorizontal
            ? activeTransverseCoord + lateralAtPoint
            : sampleCoord;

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
            // Sección 3: Incrementar sutilmente la intensidad cromática de las bandas secundarias
            // conservando el tono verde, amarillo y rojo de cada nivel sin saturación agresiva
            const baseColor = layerDesc.color.clone().offsetHSL(0, 0.085, 0.022);
            const topColor = baseColor.clone().offsetHSL(0, 0.035, 0.068);
            const bottomColor = baseColor.clone().offsetHSL(0, 0.025, -0.015);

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
                roughness: 0.25,
                metalness: 0.06,
                emissive: baseColor.clone(),
                emissiveIntensity: 0.22,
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
        const isIntroCascade = Boolean(this.band.introCascadeActive);
        const introDeployP = isIntroCascade
            ? THREE.MathUtils.clamp(this.band.introSecondaryDeployProgress || 0, 0, 1)
            : 1.0;
        const introDropOffset = isIntroCascade ? (this.band.introCurrentDropOffset || 0) : 0.0;

        if (
            this.band.currentElevation <= 0.012 ||
            visBlend <= 0.01 ||
            (!isIntroCascade && this.band.state === "IDLE") ||
            (isIntroCascade && introDeployP <= 0.002)
        ) {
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
            (0.21 + 0.09 * this.band.hoverVisualBlend + 0.07 * this.band.continuousGlowBlend * pulseWave) *
            visBlend;

        for (let k = 0; k < K; k++) {
            const item = this.layerItems[k];
            // Distribución uniforme con mayor separación vertical entre la base y la cima de la montaña
            // k=0 es la capa superior (bajo la banda principal) y k=K-1 la capa inferior (cerca de la superficie)
            const normalizedLayerOrder = K === 1 ? 0.5 : (K - 1 - k) / (K - 1);

            // Despliegue y retracción progresiva en cascada suave (desde la banda principal hacia abajo en la entrada)
            let rawLayerT;
            if (isIntroCascade) {
                const introStagger = (k / Math.max(1, K)) * 0.52;
                rawLayerT = THREE.MathUtils.clamp(
                    (introDeployP - introStagger) / Math.max(0.01, 1.0 - introStagger),
                    0,
                    1
                );
            } else {
                const staggerDelay = (k / Math.max(1, K)) * 0.16;
                rawLayerT = THREE.MathUtils.clamp(
                    (elevRatio - staggerDelay * 0.36) / Math.max(0.01, 1 - staggerDelay * 0.36),
                    0,
                    1
                );
            }
            const layerDeploy = rawLayerT * rawLayerT * (3 - 2 * rawLayerT);

            const opacityEnvelope = THREE.MathUtils.smoothstep(elevRatio, 0.02, 0.24);
            item.material.opacity = THREE.MathUtils.clamp(opacityEnvelope * layerDeploy * visBlend * 0.98, 0, 0.98);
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
                const principalUndersideY =
                    layerOffset +
                    this.band.currentElevation * archProfile +
                    waveDy * 0.55 +
                    introDropOffset;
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
                laggedContactNormU: 0.5,
                isReturning: false,
                returnElapsed: 0.0,
                returnDuration: idx === 0 ? 0.56 : 0.72,
                returnStartElevation: 0.0,
                returnStartLateral: 0.0,
                returnStartContactU: 0.5
            });
        });
    }

    /**
     * Inicia la animación de retorno coordinada y acelerada de ambas estelas al deseleccionar
     * o retirar el hover de una banda roja (Sección 6).
     */
    startReturnAnimation() {
        if (!this.isEnabled || this.trailItems.length === 0) return;

        const baseBandReturn = Math.max(0.25, (this.band && this.band.config.returnDuration) || 1.05);
        for (let i = 0; i < this.trailItems.length; i++) {
            const item = this.trailItems[i];
            item.isReturning = true;
            item.returnElapsed = 0.0;
            // La primera estela retorna más rápido (58% del tiempo base) y la segunda le sigue coordinadamente (74%)
            item.returnDuration = i === 0 ? (baseBandReturn * 0.58) : (baseBandReturn * 0.74);
            item.returnStartElevation = Math.max(item.laggedElevation, this.band.currentElevation * (i === 0 ? 0.92 : 0.85));
            item.returnStartLateral = item.laggedLateral;
            item.returnStartContactU = item.laggedContactNormU;
        }
    }

    /**
     * Verifica si ambas estelas han completado realmente su recorrido de retorno hasta la posición original.
     */
    hasCompletedReturn() {
        if (!this.isEnabled || this.trailItems.length === 0) return true;
        for (let i = 0; i < this.trailItems.length; i++) {
            const item = this.trailItems[i];
            if (item.isReturning || item.laggedElevation > 0.0008 || Math.abs(item.laggedLateral) > 0.0008) {
                return false;
            }
        }
        return true;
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
        const isBandActive = (this.band.state === "HOVERED" || this.band.isSelected) && this.band.isFilterEnabled;

        for (let tIdx = 0; tIdx < this.trailItems.length; tIdx++) {
            const item = this.trailItems[tIdx];
            const c = item.cfg;

            // Reloj interno suavizado para que las siluetas acompañen el movimiento a menor velocidad
            const phaseScale = c.phaseSpeedScale !== undefined ? c.phaseSpeedScale : 0.50;
            item.trailWaveClock += dt * phaseScale;

            let vertexFollowBlend;

            if (isBandActive) {
                item.isReturning = false;
                item.returnElapsed = 0.0;

                const lagBlend = dt > 0 ? (1 - Math.exp(-(c.lerpRate || 4.0) * dt)) : 1.0;
                vertexFollowBlend = dt > 0 ? (1 - Math.exp(-(c.vertexFollowRate || 3.5) * dt)) : 1.0;

                item.laggedElevation = THREE.MathUtils.lerp(item.laggedElevation, this.band.currentElevation, lagBlend);
                item.laggedLateral = THREE.MathUtils.lerp(item.laggedLateral, this.band.currentLateral, lagBlend);
                item.laggedContactNormU = THREE.MathUtils.lerp(item.laggedContactNormU, this.band.contactNormU, lagBlend);
            } else if (item.isReturning || this.band.state === "RETURNING" || item.laggedElevation > 0.0005 || Math.abs(item.laggedLateral) > 0.0005) {
                if (!item.isReturning) {
                    item.isReturning = true;
                    item.returnElapsed = 0.0;
                    const baseBandReturn = Math.max(0.25, this.band.config.returnDuration || 1.05);
                    item.returnDuration = tIdx === 0 ? (baseBandReturn * 0.58) : (baseBandReturn * 0.74);
                    item.returnStartElevation = item.laggedElevation;
                    item.returnStartLateral = item.laggedLateral;
                    item.returnStartContactU = item.laggedContactNormU;
                }

                item.returnElapsed += dt;
                const dur = Math.max(0.12, item.returnDuration);
                const p = Math.min(1.0, item.returnElapsed / dur);

                // Curva de descenso suave y más veloz que garantiza llegada exacta a 0 antes de finalizar el retorno
                const cosineEase = 0.5 * (1.0 + Math.cos(Math.PI * p));
                const verticalFactor = cosineEase * Math.pow(1.0 - p, 1.15);
                const lateralFactor = Math.pow(1.0 - p, 2.0) * Math.cos(1.25 * Math.PI * p);

                item.laggedElevation = item.returnStartElevation * verticalFactor;
                item.laggedLateral = item.returnStartLateral * lateralFactor;
                item.laggedContactNormU = THREE.MathUtils.lerp(item.returnStartContactU, 0.5, 1.0 - Math.pow(1.0 - p, 2.2));

                // Incrementar progresivamente la tasa de seguimiento de vértices durante el descenso para evitar cola residual
                const returnFollowRate = THREE.MathUtils.lerp((c.vertexFollowRate || 3.5) * 2.2, 24.0, p);
                vertexFollowBlend = p >= 0.995
                    ? 1.0
                    : (dt > 0 ? (1 - Math.exp(-returnFollowRate * dt)) : 1.0);

                if (p >= 1.0) {
                    item.laggedElevation = 0.0;
                    item.laggedLateral = 0.0;
                    item.laggedContactNormU = 0.5;
                    item.isReturning = false;
                }
            } else {
                item.laggedElevation = 0.0;
                item.laggedLateral = 0.0;
                item.laggedContactNormU = 0.5;
                vertexFollowBlend = dt > 0 ? (1 - Math.exp(-((c.vertexFollowRate || 3.5) * 1.35) * dt)) : 1.0;
            }

            const delayedTime = item.trailWaveClock - (c.timeDelay || 0.22);
            const refTime = item.trailWaveClock;

            const isTrailElevated = item.laggedElevation > 0.0005 || Math.abs(item.laggedLateral) > 0.0005;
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

    reset(hardSnapToRest = false) {
        if (!this.isEnabled) return;
        for (let i = 0; i < this.trailItems.length; i++) {
            const item = this.trailItems[i];
            item.isReturning = false;
            item.returnElapsed = 0.0;
            item.laggedElevation = 0.0;
            item.laggedLateral = 0.0;
            item.laggedContactNormU = 0.5;
            if (hardSnapToRest) {
                item.smoothedPositions.set(item.restPositions);
                item.geometry.attributes.position.array.set(item.restPositions);
                item.geometry.attributes.position.needsUpdate = true;
            }
        }
        if (hardSnapToRest) {
            this.update(0.0);
        }
    }
}

/**
 * Sección 4: Estela traslúcida para la banda principal cuando está seleccionada mediante clic.
 * - Conserva el mismo tono cromático predominante de la banda seleccionada (verde, amarillo o rojo).
 * - Es ligeramente más grande que la banda principal, sobresaliendo moderadamente como una silueta
 *   geométrica sólida pero semitransparente y ligeramente difuminada (dos envolventes concéntricas
 *   con NormalBlending, sin destellos ni halo de neón aditivo).
 * - Incorpora una animación continua, suave y discreta de respiración/desplazamiento orgánico.
 * - Aparece al seleccionar la banda y desaparece suavemente al deseleccionarla, sin interferir con el raycasting.
 */
class SelectedBandTranslucentTrail3D {
    constructor(band, parentGroup) {
        this.band = band;
        this.parentGroup = parentGroup;
        this.selectionBlend = 0.0;
        this.driftClock = 0.0;
        this.shells = [];

        this.group = new THREE.Group();
        this.group.name = `${band.id}-selection-translucent-trail`;
        this.group.visible = false;
        this.parentGroup.add(this.group);

        this.buildShellMeshes();
    }

    buildShellMeshes() {
        const record = this.band.getDataRecord();
        const baseColor = (record && record.visualColor)
            ? record.visualColor.clone()
            : new THREE.Color(0x2ee56d);

        const { orientation, width, thickness, length, position, layerOffset = 0 } = this.band.config;
        const isHorizontal = orientation === "horizontal";
        const segments = SCENE_CONFIG.bandDefaults.lengthSegments;

        // Dos envolventes geométricas concéntricas con NormalBlending para lograr una silueta sólida,
        // traslúcida y ligeramente desenfocada en sus bordes sin convertirse en un halo luminoso
        const shellConfigs = [
            {
                key: "inner-silhouette",
                widthScale: 1.24,
                thicknessScale: 1.22,
                lengthScale: 1.006,
                verticalBias: 0.035,
                maxOpacity: 0.25,
                satOffset: 0.04,
                lightOffset: 0.05,
                phaseShift: 0.0,
                driftAmpLat: 0.052,
                driftAmpVert: 0.036
            },
            {
                key: "outer-soft-edge",
                widthScale: 1.38,
                thicknessScale: 1.34,
                lengthScale: 1.010,
                verticalBias: 0.055,
                maxOpacity: 0.11,
                satOffset: 0.02,
                lightOffset: 0.09,
                phaseShift: 1.15,
                driftAmpLat: 0.075,
                driftAmpVert: 0.052
            }
        ];

        shellConfigs.forEach((sc, idx) => {
            const shellW = width * sc.widthScale;
            const shellH = Math.max(0.14, thickness * sc.thicknessScale);
            const shellL = length * sc.lengthScale;

            const sizeX = isHorizontal ? shellL : shellW;
            const sizeY = shellH;
            const sizeZ = isHorizontal ? shellW : shellL;
            const segX = isHorizontal ? segments : 1;
            const segZ = isHorizontal ? 1 : segments;

            const geometry = new THREE.BoxGeometry(sizeX, sizeY, sizeZ, segX, 1, segZ);
            geometry.translate(0, sizeY * 0.5 + layerOffset + sc.verticalBias, 0);

            const posAttr = geometry.attributes.position;
            const restPositions = new Float32Array(posAttr.array.length);
            restPositions.set(posAttr.array);

            const shellColor = baseColor.clone().offsetHSL(0, sc.satOffset, sc.lightOffset);

            const material = new THREE.MeshBasicMaterial({
                color: shellColor,
                transparent: true,
                opacity: 0.0,
                blending: THREE.NormalBlending,
                depthTest: true,
                depthWrite: false,
                side: THREE.DoubleSide,
                polygonOffset: true,
                polygonOffsetFactor: 1 + idx,
                polygonOffsetUnits: 1 + idx
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.name = `${this.band.id}-sel-trail-${sc.key}`;
            mesh.position.set(position.x, position.y, position.z);
            mesh.renderOrder = 1 + idx;
            mesh.raycast = () => {};

            this.group.add(mesh);
            this.shells.push({
                cfg: sc,
                geometry,
                restPositions,
                material,
                mesh
            });
        });
    }

    update(dt) {
        const targetActive = (this.band.isSelected && this.band.isFilterEnabled) ? 1.0 : 0.0;
        const fadeSpeed = targetActive > this.selectionBlend ? 6.2 : 5.4;
        const blendFactor = dt > 0 ? (1 - Math.exp(-fadeSpeed * dt)) : 1.0;

        this.selectionBlend = THREE.MathUtils.lerp(this.selectionBlend, targetActive, blendFactor);

        if (targetActive === 0.0 && this.selectionBlend < 0.003) {
            this.selectionBlend = 0.0;
            if (this.group.visible) {
                this.group.visible = false;
            }
            return;
        }

        const visBlend = this.band.filterVisibility;
        if (visBlend <= 0.01) {
            this.group.visible = false;
            return;
        }

        this.group.visible = true;
        this.driftClock += dt * 1.35;

        const record = this.band.getDataRecord();
        const baseColor = (record && record.visualColor) ? record.visualColor : null;

        const { orientation, length, thickness, layerOffset = 0 } = this.band.config;
        const isHorizontal = orientation === "horizontal";
        const halfLen = length * 0.5;
        const maxElev = Math.max(0.01, this.band.config.maxElevation);
        const elevRatio = THREE.MathUtils.clamp(this.band.currentElevation / maxElev, 0, 1);
        const crestVolumeFactor = SCENE_CONFIG.bandDefaults.mountainCrestVolumeBoost || 0.30;

        for (let sIdx = 0; sIdx < this.shells.length; sIdx++) {
            const shell = this.shells[sIdx];
            const sc = shell.cfg;

            if (baseColor) {
                shell.material.color.copy(baseColor).offsetHSL(0, sc.satOffset, sc.lightOffset);
            }

            // Ligera modulación suave de opacidad sin destellos
            const subtleBreath = 0.94 + 0.06 * Math.sin(this.driftClock * 1.1 + sc.phaseShift);
            shell.material.opacity = sc.maxOpacity * this.selectionBlend * visBlend * subtleBreath;

            const posAttr = shell.geometry.attributes.position;
            const arr = posAttr.array;
            const rest = shell.restPositions;

            for (let i = 0; i < arr.length; i += 3) {
                const rx = rest[i];
                const ry = rest[i + 1];
                const rz = rest[i + 2];

                const uCoord = isHorizontal ? rx : rz;
                const vCoord = isHorizontal ? rz : rx;
                const s = THREE.MathUtils.clamp((uCoord + halfLen) / length, 0, 1);
                const sinEnvelope = Math.sin(Math.PI * s);

                const archProfile = this.band.computeArchProfileAtNormalizedS(s);
                const waveDy = this.band.computeWaveDisplacementAtNormalizedS(s);
                const microHorizLat = this.band.computeHorizontalMicroOscillationAtNormalizedS(s);

                const isTopVertex = (ry - layerOffset) > thickness * 0.45;
                const mountainCrestRelief = isTopVertex
                    ? thickness * crestVolumeFactor * elevRatio * archProfile
                    : 0.0;

                // Variaciones muy sutiles y continuas de posición, escala transversal y altura
                const softLatDrift =
                    Math.sin(this.driftClock + sc.phaseShift + s * Math.PI * 1.6) *
                    sc.driftAmpLat *
                    (0.35 + 0.65 * sinEnvelope) *
                    this.selectionBlend;

                const softVertDrift =
                    (0.5 + 0.5 * Math.cos(this.driftClock * 0.92 + sc.phaseShift - s * Math.PI * 1.2)) *
                    sc.driftAmpVert *
                    (0.30 + 0.70 * archProfile) *
                    this.selectionBlend;

                const softWidthScale =
                    1.0 +
                    0.032 *
                    Math.sin(this.driftClock * 0.85 + sc.phaseShift + s * Math.PI) *
                    this.selectionBlend;

                const dy = this.band.currentElevation * archProfile + mountainCrestRelief + waveDy + softVertDrift;
                const dLat = this.band.currentLateral * archProfile + microHorizLat + softLatDrift;
                const scaledV = vCoord * softWidthScale;

                arr[i] = isHorizontal ? rx : scaledV + dLat;
                arr[i + 1] = ry + dy;
                arr[i + 2] = isHorizontal ? scaledV + dLat : rz;
            }

            posAttr.needsUpdate = true;
        }
    }

    reset() {
        this.selectionBlend = 0.0;
        this.group.visible = false;
        for (let i = 0; i < this.shells.length; i++) {
            this.shells[i].material.opacity = 0.0;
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

        // Estado de caída en cascada tipo dominó y despliegue automático de bandas secundarias en la entrada inicial (Sección 4)
        this.introCascadeActive = false;
        this.introCascadeRunning = false;
        this.introCascadeElapsed = 0.0;
        this.introCascadeDelay = 0.0;
        this.introCascadeDuration = 1.32;
        this.introDropStartHeight = 16.5;
        this.introCurrentDropOffset = 0.0;
        this.introSecondaryDeployProgress = 0.0;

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
        this.selectionTrail = new SelectedBandTranslucentTrail3D(this, this.parentGroup);
    }

    /**
     * Prepara la banda en estado oculto elevado para la secuencia inicial de caída tipo dominó (Sección 4).
     */
    prepareIntroCascade(delaySeconds = 0.0, durationSeconds = 1.32) {
        this.introCascadeActive = true;
        this.introCascadeRunning = false;
        this.introCascadeElapsed = 0.0;
        this.introCascadeDelay = Math.max(0, delaySeconds);
        this.introCascadeDuration = Math.max(0.45, durationSeconds);
        this.introCurrentDropOffset = this.introDropStartHeight;
        this.introSecondaryDeployProgress = 0.0;
        this.currentElevation = 0.0;
        this.currentLateral = 0.0;
        this.contactNormU = 0.5;
        this.targetNormU = 0.5;

        this.mesh.visible = false;
        this.auraMesh.visible = false;
        if (this.secondaryStack) {
            this.secondaryStack.reset();
        }
        if (this.redDualTrail && this.redDualTrail.group) {
            this.redDualTrail.group.visible = false;
        }
        if (this.selectionTrail) {
            this.selectionTrail.reset();
        }
        if (this.label && this.label.group) {
            this.label.group.visible = false;
        }
    }

    startIntroCascadeRun() {
        if (!this.introCascadeActive) return;
        this.introCascadeRunning = true;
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

        if (this.redDualTrail) {
            this.redDualTrail.startReturnAnimation();
        }

        if (this.currentElevation <= 0.001 && Math.abs(this.currentLateral) <= 0.001) {
            if (!this.redDualTrail || this.redDualTrail.hasCompletedReturn()) {
                this.resetToRest(false);
                return;
            }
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
            if (perpBand.introCascadeActive && !perpBand.mesh.visible) continue;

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

        const introDropOffset = this.introCascadeActive ? (this.introCurrentDropOffset || 0.0) : 0.0;

        return {
            elevationAtPoint: this.currentElevation * profile + crestBoost + waveDy + introDropOffset,
            lateralAtPoint: this.currentLateral * profile + microHorizLat
        };
    }

    onCursorHover(worldPoint) {
        if (!this.isFilterEnabled || this.introCascadeActive) return;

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
        // Secuencia inicial de caída tipo dominó de la banda principal y despliegue progresivo de sus bandas secundarias (Sección 4)
        if (this.introCascadeActive) {
            if (!this.introCascadeRunning) {
                return;
            }

            this.introCascadeElapsed += dt;
            const rawElapsed = this.introCascadeElapsed - this.introCascadeDelay;

            if (rawElapsed <= 0) {
                if (this.mesh.visible) this.mesh.visible = false;
                if (this.auraMesh.visible) this.auraMesh.visible = false;
                return;
            }

            const localT = rawElapsed / this.introCascadeDuration;

            if (localT < 1.0) {
                this.mesh.visible = true;
                this.auraMesh.visible = true;

                // Fase 1 (0.00 -> 0.35): Caída vertical de la banda principal desde arriba hasta su posición de aterrizaje
                if (localT < 0.35) {
                    const fallP = THREE.MathUtils.clamp(localT / 0.35, 0, 1);
                    const fallEase = 1.0 - Math.pow(1.0 - fallP, 2.65);
                    this.introCurrentDropOffset = (1.0 - fallEase) * this.introDropStartHeight;
                    this.currentElevation =
                        (this.config.maxElevation * 0.72) * THREE.MathUtils.smoothstep(fallP, 0.15, 1.0);
                    this.introSecondaryDeployProgress = 0.0;
                    if (this.label && this.label.group) {
                        this.label.group.visible = fallP > 0.16;
                    }
                }
                // Fase 2 (0.35 -> 0.76): Despliegue progresivo de las bandas secundarias desde la banda principal hacia abajo
                else if (localT < 0.76) {
                    this.introCurrentDropOffset = 0.0;
                    const secP = THREE.MathUtils.clamp((localT - 0.35) / 0.41, 0, 1);
                    const landingCushion = Math.sin(secP * Math.PI) * 0.035;
                    this.currentElevation = this.config.maxElevation * (0.72 + landingCushion);
                    this.introSecondaryDeployProgress = secP;
                    if (this.label && this.label.group) {
                        this.label.group.visible = true;
                    }
                }
                // Fase 3 (0.76 -> 1.00): Ensamblaje suave de la banda principal y sus capas secundarias sobre el mapa
                else {
                    this.introCurrentDropOffset = 0.0;
                    const settleP = THREE.MathUtils.clamp((localT - 0.76) / 0.24, 0, 1);
                    const settleEase = 0.5 * (1.0 - Math.cos(Math.PI * settleP));
                    this.currentElevation = (this.config.maxElevation * 0.72) * (1.0 - settleEase);
                    this.introSecondaryDeployProgress = 1.0 - settleEase * 0.25;
                    if (this.label && this.label.group) {
                        this.label.group.visible = true;
                    }
                }

                this.updateWaveAnimation(dt);
                this.applyDeformation();
                this.applyVertexChromaticProfile();
                if (this.secondaryStack) {
                    this.secondaryStack.update();
                }
                if (this.label) {
                    this.label.updateTransform(camera, dt);
                }
                return;
            }

            // Finalización del despliegue dominó de esta banda: activar estado normal
            this.introCascadeActive = false;
            this.introCascadeRunning = false;
            this.introCurrentDropOffset = 0.0;
            this.introSecondaryDeployProgress = 0.0;
            this.mesh.visible = true;
            this.auraMesh.visible = true;
            if (this.label && this.label.group) {
                this.label.group.visible = true;
            }
            if (this.redDualTrail && this.redDualTrail.group) {
                this.redDualTrail.group.visible = true;
                this.redDualTrail.reset(true);
            }
            this.resetToRest(false);
            if (this.label) {
                this.label.updateTransform(camera, dt);
            }
            return;
        }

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

            this.currentElevation = p >= 1.0 ? 0.0 : (this.returnStartElevation * verticalFactor);
            this.currentLateral = p >= 1.0 ? 0.0 : (this.returnStartLateral * lateralFactor);
            this.contactNormU = THREE.MathUtils.lerp(this.contactNormU, 0.5, dt * 3.5);

            const trailsFinished = !this.redDualTrail || this.redDualTrail.hasCompletedReturn();

            if (p >= 1.0 && trailsFinished) {
                this.resetToRest(false);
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

        if (this.selectionTrail) {
            this.selectionTrail.update(dt);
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
        const introDropOffset = this.introCascadeActive ? (this.introCurrentDropOffset || 0.0) : 0.0;
        const isElevated =
            this.currentElevation > 0.001 ||
            Math.abs(this.currentLateral) > 0.001 ||
            introDropOffset > 0.001;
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

            const dy = this.currentElevation * archProfile + mountainCrestRelief + waveDy + introDropOffset;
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

                const dy = this.currentElevation * archProfile * 0.92 + waveDy * 0.85 + introDropOffset * 0.35;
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

    resetToRest(hardReset = false) {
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
        // Solo reiniciar abruptamente las estelas cuando se cambie de modelo fuera de cámara (hardReset = true).
        // Al finalizar un retorno normal (hardReset = false), las estelas ya completaron su curva de descenso suave
        // y continúan su animación de reposo sin ningún corte ni salto de posición (Sección 6).
        if (this.redDualTrail && hardReset) {
            this.redDualTrail.reset(true);
        }
        if (this.selectionTrail && hardReset) {
            this.selectionTrail.reset();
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

                // Evalúa una banda rectilínea horizontal (izquierda <-> derecha) con ancho ~1/12 del ancho de pantalla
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

                    float bodyEnvelope = smoothstep(1.05, 0.22, abs(normAlong));
                    // Trayectoria completamente rectilínea sobre el eje horizontal (sin oscilaciones ni zigzagueo)
                    float centerY = laneY;
                    // Convertir distancia vertical a unidades de ancho de pantalla (1/12 de W)
                    float dyInWidthUnits = abs(cellUV.y - centerY) / max(0.35, aspect);

                    float crossProfile = 1.0 - smoothstep(halfW * 0.28, halfW, dyInWidthUnits);
                    return crossProfile * bodyEnvelope;
                }

                // Evalúa una banda rectilínea vertical (arriba <-> abajo) con ancho ~1/12 del ancho de pantalla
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

                    float bodyEnvelope = smoothstep(1.05, 0.22, abs(normAlong));
                    // Trayectoria completamente rectilínea sobre el eje vertical (sin oscilaciones ni zigzagueo)
                    float centerX = laneX;
                    float dxInWidthUnits = abs(cellUV.x - centerX);

                    float crossProfile = 1.0 - smoothstep(halfW * 0.28, halfW, dxInWidthUnits);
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

                // La superficie sólida rodea al modelo con un margen equilibrado y se funde suavemente con el fondo pixelizado
                float surfaceFillFade = 1.0 - smoothstep(uFadeStart, uSurfaceFadeEnd, modelDist);
                surfaceFillFade = pow(max(0.0, surfaceFillFade), 1.35);

                // Superficie completamente limpia de líneas grises de cuadrícula de fondo para no interferir
                // con los cuadros del mapa ni con los cruces de cebra en ningún ángulo de cámara (Sección 2)
                float finalAlpha = clamp(uCoreOpacity * surfaceFillFade, 0.0, 0.98) * outerHorizonMask;

                if (finalAlpha <= 0.002) {
                    discard;
                }

                gl_FragColor = vec4(uSurfaceColor, finalAlpha);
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

// ==========================================================
// 8.5. SISTEMA PROCEDURAL DE MODELOS 3D LOW-POLY RETRO (ESTÉTICA PS1 TRANSLÚCIDA)
//      Y SISTEMA DE POSICIONAMIENTO ESPACIAL POR GEOMETRÍA DE CUADRA
// ==========================================================

const PS1_LOW_POLY_PALETTE = {
    bodySurface: 0x9cb8d4,
    garmentSurface: 0x82a0be,
    accentSurface: 0xbad4ec,
    pedestalSurface: 0x6c8298,
    structureSurface: 0x8aa4be,
    darkFrameSurface: 0x52667a,
    glassSurface: 0xc8e2f8,
    waterSurface: 0x74b2dc,
    edgePrimary: 0xd8ecff,
    edgeSecondary: 0x9ab8d6,
    edgePedestal: 0x8ea6be,
    edgeAccent: 0xeaf4ff
};

/**
 * Deshabilita recursivamente el raycasting en todos los nodos de un modelo decorativo
 * para garantizar que nunca interfiera con el hover, hitboxes ni selección de bandas.
 */
function disableDecorativeRaycast(rootObject) {
    if (!rootObject) return;
    rootObject.userData.isDecorativeLowPoly = true;
    rootObject.traverse((node) => {
        node.userData.isDecorativeLowPoly = true;
        node.raycast = () => {};
    });
}

/**
 * Crea una pieza low-poly estilo PS1 en modo WIREFRAME PURO (Sección 2):
 * - Elimina por completo cualquier malla superficial o relleno de caras poligonales.
 * - Representa el volumen tridimensional exclusivamente mediante sus aristas estructurales
 *   (THREE.LineSegments a partir de aristas poligonales deduplicadas o THREE.EdgesGeometry).
 */
function createPS1LowPolyPart(geometry, options = {}) {
    const partGroup = new THREE.Group();
    if (options.name) {
        partGroup.name = options.name;
    }

    const edgeColor = options.edgeColor !== undefined ? options.edgeColor : PS1_LOW_POLY_PALETTE.edgePrimary;
    const edgeOpacity = options.edgeOpacity !== undefined ? options.edgeOpacity : 0.88;
    const thresholdAngle = options.thresholdAngle !== undefined ? options.thresholdAngle : 12;

    if (options.showEdges !== false) {
        let edgesGeo;
        if (geometry && geometry.userData && geometry.userData.wireframePositions) {
            edgesGeo = new THREE.BufferGeometry();
            edgesGeo.setAttribute(
                "position",
                new THREE.BufferAttribute(geometry.userData.wireframePositions, 3)
            );
        } else {
            edgesGeo = new THREE.EdgesGeometry(geometry, thresholdAngle);
        }

        const edgesMat = new THREE.LineBasicMaterial({
            color: edgeColor,
            transparent: true,
            opacity: edgeOpacity,
            depthTest: true,
            depthWrite: false
        });
        const edgesLine = new THREE.LineSegments(edgesGeo, edgesMat);
        edgesLine.name = options.name ? `${options.name}-wireframe` : "ps1-lowpoly-wireframe";
        edgesLine.raycast = () => {};
        edgesLine.renderOrder = (options.renderOrder !== undefined ? options.renderOrder : 2) + 1;
        partGroup.add(edgesLine);
    }

    partGroup.userData.isDecorativeLowPoly = true;
    return partGroup;
}

/**
 * Construye una geometría BufferGeometry personalizada conectando una secuencia de anillos
 * poligonales 3D (cada anillo es un array de N vértices [x, y, z]) y extrae simultáneamente
 * sus aristas estructurales limpias y deduplicadas (anillos + aristas longitudinales, sin
 * diagonales internas de triangulación) para el renderizado wireframe puro (Sección 2).
 */
function createLoftedRingsGeometry(rings, options = {}) {
    const numRings = rings.length;
    if (numRings < 2) {
        return new THREE.BufferGeometry();
    }
    const ringSize = rings[0].length;
    const closeStart = options.closeStart !== false;
    const closeEnd = options.closeEnd !== false;

    const positions = [];
    const indices = [];
    const wireSegments = [];
    const seenEdges = new Set();

    const quantKey = (v) => `${Math.round(v[0] * 1000)},${Math.round(v[1] * 1000)},${Math.round(v[2] * 1000)}`;
    const addUniqueWireEdge = (vA, vB) => {
        const kA = quantKey(vA);
        const kB = quantKey(vB);
        if (kA === kB) return;
        const edgeKey = kA < kB ? `${kA}|${kB}` : `${kB}|${kA}`;
        if (seenEdges.has(edgeKey)) return;
        seenEdges.add(edgeKey);
        wireSegments.push(vA[0], vA[1], vA[2], vB[0], vB[1], vB[2]);
    };

    for (let r = 0; r < numRings; r++) {
        const ring = rings[r];
        for (let s = 0; s < ringSize; s++) {
            const v = ring[s];
            positions.push(v[0], v[1], v[2]);
            const vNext = ring[(s + 1) % ringSize];
            addUniqueWireEdge(v, vNext);
        }
    }

    for (let r = 0; r < numRings - 1; r++) {
        const rowA = r * ringSize;
        const rowB = (r + 1) * ringSize;
        const ringA = rings[r];
        const ringB = rings[r + 1];
        for (let s = 0; s < ringSize; s++) {
            const nextS = (s + 1) % ringSize;
            const a0 = rowA + s;
            const a1 = rowA + nextS;
            const b0 = rowB + s;
            const b1 = rowB + nextS;

            indices.push(a0, b0, a1);
            indices.push(a1, b0, b1);

            addUniqueWireEdge(ringA[s], ringB[s]);
        }
    }

    if (closeStart) {
        let cx = 0, cy = 0, cz = 0;
        for (let s = 0; s < ringSize; s++) {
            cx += rings[0][s][0];
            cy += rings[0][s][1];
            cz += rings[0][s][2];
        }
        const centerIdx = positions.length / 3;
        positions.push(cx / ringSize, cy / ringSize, cz / ringSize);
        for (let s = 0; s < ringSize; s++) {
            const nextS = (s + 1) % ringSize;
            indices.push(centerIdx, nextS, s);
        }
    }

    if (closeEnd) {
        let cx = 0, cy = 0, cz = 0;
        const lastRing = rings[numRings - 1];
        const lastRow = (numRings - 1) * ringSize;
        for (let s = 0; s < ringSize; s++) {
            cx += lastRing[s][0];
            cy += lastRing[s][1];
            cz += lastRing[s][2];
        }
        const centerIdx = positions.length / 3;
        positions.push(cx / ringSize, cy / ringSize, cz / ringSize);
        for (let s = 0; s < ringSize; s++) {
            const nextS = (s + 1) % ringSize;
            indices.push(centerIdx, lastRow + s, lastRow + nextS);
        }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    geometry.userData.wireframePositions = new Float32Array(wireSegments);
    return geometry;
}

/**
 * Construye un miembro anatómico o volumen articulado continuo (pierna, brazo, torso, cuello/cabeza)
 * a partir de estaciones 3D [{ pos: [x,y,z], rx, rz, twist, flattenBack, flare }] orientadas a lo largo de la curva.
 */
function createArticulatedLimbGeometry(stations, sides = 6, options = {}) {
    if (!stations || stations.length < 2) {
        return new THREE.BufferGeometry();
    }

    const rings = [];
    let prevRight = new THREE.Vector3(1, 0, 0);

    for (let i = 0; i < stations.length; i++) {
        const st = stations[i];
        const currPos = new THREE.Vector3(st.pos[0], st.pos[1], st.pos[2]);

        let tangent = new THREE.Vector3();
        if (i === 0) {
            const nextPos = new THREE.Vector3(...stations[i + 1].pos);
            tangent.subVectors(nextPos, currPos);
        } else if (i === stations.length - 1) {
            const prevPos = new THREE.Vector3(...stations[i - 1].pos);
            tangent.subVectors(currPos, prevPos);
        } else {
            const prevPos = new THREE.Vector3(...stations[i - 1].pos);
            const nextPos = new THREE.Vector3(...stations[i + 1].pos);
            tangent.subVectors(nextPos, prevPos);
        }

        if (tangent.lengthSq() < 1e-6) {
            tangent.set(0, 1, 0);
        } else {
            tangent.normalize();
        }

        // Transporte paralelo estable para evitar torsiones bruscas en codos, rodillas o hombros
        let right = prevRight.clone().addScaledVector(tangent, -prevRight.dot(tangent));
        if (right.lengthSq() < 1e-5) {
            const fallback = Math.abs(tangent.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
            right.crossVectors(tangent, fallback);
        }
        right.normalize();
        prevRight.copy(right);

        const forward = new THREE.Vector3().crossVectors(right, tangent).normalize();

        const rx = st.rx !== undefined ? st.rx : (st.r || 0.12);
        const rz = st.rz !== undefined ? st.rz : (st.r || 0.12);
        const twist = st.twist || 0;
        const offX = st.offsetX || 0;
        const offZ = st.offsetZ || 0;

        const ring = [];
        for (let s = 0; s < sides; s++) {
            const angle = (s / sides) * Math.PI * 2 + twist;
            let lx = Math.cos(angle) * rx + offX;
            let lz = Math.sin(angle) * rz + offZ;

            if (st.flattenBack && lz < 0) {
                lz *= st.flattenBack;
            }
            if (st.frontPinch && lz > 0) {
                lx *= (1.0 - st.frontPinch * (lz / Math.max(0.001, rz)));
            }

            const vx = currPos.x + right.x * lx + forward.x * lz;
            const vy = currPos.y + right.y * lx + forward.y * lz;
            const vz = currPos.z + right.z * lx + forward.z * lz;
            ring.push([vx, vy, vz]);
        }
        rings.push(ring);
    }

    return createLoftedRingsGeometry(rings, options);
}

/**
 * Construye una geometría de revolución poligonal de baja densidad a partir de un perfil 2D [[r, y], ...].
 */
function createPolygonalLatheGeometry(profile2D, segments = 10, options = {}) {
    const rings = [];
    const twistStep = options.alternateTwist ? (Math.PI / segments) * 0.15 : 0;

    for (let i = 0; i < profile2D.length; i++) {
        const r = Math.max(0.001, profile2D[i][0]);
        const y = profile2D[i][1];
        const ring = [];
        const twist = (i % 2 === 1) ? twistStep : 0;

        for (let s = 0; s < segments; s++) {
            const angle = (s / segments) * Math.PI * 2 + twist;
            ring.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
        }
        rings.push(ring);
    }

    return createLoftedRingsGeometry(rings, {
        closeStart: options.closeStart !== undefined ? options.closeStart : true,
        closeEnd: options.closeEnd !== undefined ? options.closeEnd : true
    });
}

/**
 * Construye una geometría BufferGeometry personalizada a partir de vértices e índices explícitos.
 */
function createCustomTriangulatedGeometry(positionsFlat, indicesFlat) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positionsFlat, 3));
    if (indicesFlat && indicesFlat.length > 0) {
        geometry.setIndex(indicesFlat);
    }
    geometry.computeVertexNormals();
    return geometry;
}

/**
 * Construye un pedestal poligonal escalonado con molduras biseladas (reutilizable para estatuas).
 */
function createLowPolyPedestal(options = {}) {
    const group = new THREE.Group();
    group.name = options.name || "low-poly-pedestal";

    const sides = options.sides || 8;
    const widthScale = options.widthScale || 1.0;
    const depthScale = options.depthScale || 1.0;
    const height = options.height || 0.78;
    const baseRadius = options.baseRadius || 0.92;
    const rotOffset = sides === 8 ? (Math.PI / 8) : 0;

    // Perfil arquitectónico escalonado: zócalo -> bisel -> fuste -> cornisa -> plataforma superior
    const profile = [
        [baseRadius * 1.04, 0.00],
        [baseRadius * 1.04, height * 0.16],
        [baseRadius * 0.88, height * 0.28],
        [baseRadius * 0.76, height * 0.32],
        [baseRadius * 0.74, height * 0.76],
        [baseRadius * 0.86, height * 0.86],
        [baseRadius * 0.86, height * 0.95],
        [baseRadius * 0.78, height * 1.00]
    ];

    const rings = profile.map(([r, y]) => {
        const ring = [];
        for (let s = 0; s < sides; s++) {
            const a = (s / sides) * Math.PI * 2 + rotOffset;
            ring.push([Math.cos(a) * r * widthScale, y, Math.sin(a) * r * depthScale]);
        }
        return ring;
    });

    const pedestalGeo = createLoftedRingsGeometry(rings, { closeStart: true, closeEnd: true });
    const pedestalPart = createPS1LowPolyPart(pedestalGeo, {
        name: "pedestal-main",
        fillColor: PS1_LOW_POLY_PALETTE.pedestalSurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePedestal,
        edgeOpacity: 0.88,
        thresholdAngle: 14
    });

    group.add(pedestalPart);
    group.userData.topY = height;
    disableDecorativeRaycast(group);
    return group;
}

/**
 * Construye una bandera poligonal tridimensional (asta + paño poligonal elevado con pliegues facetados,
 * sin texturas ni simulación de tela realista).
 */
function createLowPolyFlag(options = {}) {
    const flagGroup = new THREE.Group();
    flagGroup.name = options.name || "low-poly-flag";

    const poleLength = options.poleLength || 2.35;
    const poleRadius = options.poleRadius || 0.032;

    // Asta poligonal hexagonal con punta de lanza superior
    const poleStations = [
        { pos: [0, -0.55, 0], rx: poleRadius * 0.95, rz: poleRadius * 0.95 },
        { pos: [0, poleLength - 0.16, 0], rx: poleRadius, rz: poleRadius },
        { pos: [0, poleLength - 0.10, 0], rx: poleRadius * 1.65, rz: poleRadius * 1.65 },
        { pos: [0, poleLength + 0.06, 0], rx: 0.005, rz: 0.005 }
    ];
    const poleGeo = createArticulatedLimbGeometry(poleStations, 6);
    const polePart = createPS1LowPolyPart(poleGeo, {
        name: "flag-pole",
        fillColor: PS1_LOW_POLY_PALETTE.structureSurface,
        fillOpacity: 0.46,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        edgeOpacity: 0.90,
        thresholdAngle: 18
    });
    flagGroup.add(polePart);

    // Paño de la bandera: malla poligonal 3D con grosor y 4 columnas facetadas ligeramente elevadas (no horizontal)
    const yBottom = poleLength * 0.40;
    const yTop = poleLength - 0.14;
    const halfThick = 0.022;

    // Columnas a lo largo del paño: se eleva oblicuamente (+Y) con un pliegue poligonal limpio
    const columns = [
        { x: poleRadius * 0.9, dy: 0.00, z: 0.00 },
        { x: 0.34,             dy: 0.14, z: 0.09 },
        { x: 0.68,             dy: 0.24, z: -0.05 },
        { x: 1.02,             dy: 0.36, z: 0.07 },
        { x: 1.32,             dy: 0.44, z: 0.01 }
    ];

    const flagRings = columns.map((col, idx) => {
        const heightScale = 1.0 - idx * 0.045;
        const hSpan = (yTop - yBottom) * heightScale;
        const y0 = yBottom + col.dy;
        const y1 = y0 + hSpan;
        const yMid = (y0 + y1) * 0.5;
        const zFold = (idx % 2 === 1) ? 0.035 : -0.025;
        return [
            [col.x, y0,   col.z - halfThick],
            [col.x, yMid, col.z + zFold - halfThick],
            [col.x, y1,   col.z - halfThick],
            [col.x, y1,   col.z + halfThick],
            [col.x, yMid, col.z + zFold + halfThick],
            [col.x, y0,   col.z + halfThick]
        ];
    });

    const clothGeo = createLoftedRingsGeometry(flagRings, { closeStart: true, closeEnd: true });
    const clothPart = createPS1LowPolyPart(clothGeo, {
        name: "flag-cloth",
        fillColor: PS1_LOW_POLY_PALETTE.accentSurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        edgeOpacity: 0.92,
        thresholdAngle: 10
    });
    flagGroup.add(clothPart);

    disableDecorativeRaycast(flagGroup);
    return flagGroup;
}

/**
 * Construye un sable poligonal (empuñadura, pomo, guarda curva y hoja facetada en diamante).
 */
function createLowPolySword(options = {}) {
    const swordGroup = new THREE.Group();
    swordGroup.name = options.name || "low-poly-sword";

    // 1. Empuñadura y pomo
    const hiltStations = [
        { pos: [0, -0.22, -0.02], rx: 0.042, rz: 0.048 }, // Pomo
        { pos: [0, -0.16, -0.01], rx: 0.026, rz: 0.034 },
        { pos: [0, -0.08,  0.00], rx: 0.030, rz: 0.040 }, // Centro empuñadura
        { pos: [0,  0.00,  0.00], rx: 0.028, rz: 0.036 }
    ];
    const hiltGeo = createArticulatedLimbGeometry(hiltStations, 6);
    swordGroup.add(createPS1LowPolyPart(hiltGeo, {
        name: "sword-hilt",
        fillColor: PS1_LOW_POLY_PALETTE.darkFrameSurface,
        fillOpacity: 0.48,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        edgeOpacity: 0.90,
        thresholdAngle: 15
    }));

    // 2. Guarda (cruceta y arco guardamonte poligonal)
    const guardStations = [
        { pos: [0, 0.01, -0.11], rx: 0.025, rz: 0.022 },
        { pos: [0, 0.01,  0.02], rx: 0.052, rz: 0.035 },
        { pos: [0, 0.00,  0.11], rx: 0.030, rz: 0.024 },
        { pos: [0, -0.09, 0.12], rx: 0.022, rz: 0.020 },
        { pos: [0, -0.17, 0.04], rx: 0.020, rz: 0.018 },
        { pos: [0, -0.18, -0.01], rx: 0.022, rz: 0.020 }
    ];
    const guardGeo = createArticulatedLimbGeometry(guardStations, 6);
    swordGroup.add(createPS1LowPolyPart(guardGeo, {
        name: "sword-guard",
        fillColor: PS1_LOW_POLY_PALETTE.structureSurface,
        fillOpacity: 0.46,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        edgeOpacity: 0.92,
        thresholdAngle: 14
    }));

    // 3. Hoja de sección romboidal (diamante de 4 aristas) con ligera curvatura de sable hacia arriba
    const bladeRings = [
        { y: 0.02, z: 0.00,  w: 0.018, d: 0.056 },
        { y: 0.34, z: 0.01,  w: 0.016, d: 0.050 },
        { y: 0.68, z: 0.035, w: 0.013, d: 0.042 },
        { y: 0.98, z: 0.075, w: 0.009, d: 0.030 },
        { y: 1.16, z: 0.115, w: 0.002, d: 0.004 }
    ].map((st) => [
        [0,     st.y, st.z + st.d], // Filo delantero
        [st.w,  st.y, st.z],        // Nervio lateral derecho
        [0,     st.y, st.z - st.d], // Lomo trasero
        [-st.w, st.y, st.z]         // Nervio lateral izquierdo
    ]);

    const bladeGeo = createLoftedRingsGeometry(bladeRings, { closeStart: true, closeEnd: true });
    swordGroup.add(createPS1LowPolyPart(bladeGeo, {
        name: "sword-blade",
        fillColor: PS1_LOW_POLY_PALETTE.accentSurface,
        fillOpacity: 0.46,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        edgeOpacity: 0.95,
        thresholdAngle: 8
    }));

    disableDecorativeRaycast(swordGroup);
    return swordGroup;
}

/**
 * 4.1. VALPARAÍSO — Estatua de una persona con bandera (mano izquierda) y sable en contrapicado (mano derecha)
 * sobre pedestal poligonal, para la cuadra ubicada inmediatamente debajo de Plaza Sotomayor.
 * La figura mira hacia el frente (+Z) con la cabeza ligeramente girada hacia su derecha (-X).
 */
function createLowPolyStatue(options = {}) {
    const monumentGroup = new THREE.Group();
    monumentGroup.name = options.name || "valparaiso-low-poly-statue";

    // 1. Base / Pedestal poligonal
    const pedestal = createLowPolyPedestal({
        name: "statue-pedestal",
        sides: 8,
        baseRadius: 0.96,
        height: 0.82
    });
    monumentGroup.add(pedestal);
    const baseTopY = pedestal.userData.topY || 0.82;

    const figureGroup = new THREE.Group();
    figureGroup.name = "statue-human-figure";
    figureGroup.position.set(0, baseTopY, 0);
    monumentGroup.add(figureGroup);

    // 2. Pierna derecha (x < 0: lado derecho anatómico de la figura mirando hacia +Z)
    const rightLegStations = [
        { pos: [-0.26, 0.00,  0.14], rx: 0.085, rz: 0.14, offsetZ: 0.04 }, // Calzado / pie derecho firme
        { pos: [-0.24, 0.09,  0.04], rx: 0.075, rz: 0.085 },               // Tobillo
        { pos: [-0.23, 0.34,  0.01], rx: 0.095, rz: 0.105 },               // Pantorrilla
        { pos: [-0.21, 0.56,  0.03], rx: 0.088, rz: 0.095 },               // Rodilla
        { pos: [-0.17, 0.86,  0.01], rx: 0.125, rz: 0.130 },               // Muslo
        { pos: [-0.14, 1.04,  0.00], rx: 0.135, rz: 0.135 }                // Unión cadera
    ];
    figureGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(rightLegStations, 6), {
        name: "statue-right-leg",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.38,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 14
    }));

    // 3. Pierna izquierda (x > 0: lado izquierdo anatómico, ligeramente adelantada para postura firme)
    const leftLegStations = [
        { pos: [0.25, 0.00,  0.22], rx: 0.085, rz: 0.14, offsetZ: 0.04 },  // Calzado / pie izquierdo
        { pos: [0.23, 0.09,  0.12], rx: 0.075, rz: 0.085 },                // Tobillo
        { pos: [0.22, 0.34,  0.08], rx: 0.095, rz: 0.105 },                // Pantorrilla
        { pos: [0.20, 0.56,  0.07], rx: 0.088, rz: 0.095 },                // Rodilla
        { pos: [0.16, 0.86,  0.03], rx: 0.125, rz: 0.130 },                // Muslo
        { pos: [0.14, 1.04,  0.00], rx: 0.135, rz: 0.135 }                 // Unión cadera
    ];
    figureGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(leftLegStations, 6), {
        name: "statue-left-leg",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.38,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 14
    }));

    // 4. Torso, faldón de levita, pecho, hombros y cuello en una sola malla poligonal continua de 8 lados
    const torsoStations = [
        { pos: [0.0, 0.86, -0.01], rx: 0.28, rz: 0.21, flattenBack: 0.88 }, // Faldón inferior de levita
        { pos: [0.0, 1.05,  0.00], rx: 0.22, rz: 0.16, flattenBack: 0.85 }, // Cintura
        { pos: [0.0, 1.28,  0.02], rx: 0.27, rz: 0.19, flattenBack: 0.85 }, // Costillas / abdomen
        { pos: [0.0, 1.54,  0.04], rx: 0.36, rz: 0.22, flattenBack: 0.82 }, // Pecho y línea de hombros
        { pos: [0.0, 1.66,  0.02], rx: 0.18, rz: 0.15 },                    // Base del cuello / cuello de casaca
        { pos: [0.0, 1.77,  0.02], rx: 0.095, rz: 0.095 }                   // Cuello superior
    ];
    figureGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(torsoStations, 8), {
        name: "statue-torso",
        fillColor: PS1_LOW_POLY_PALETTE.garmentSurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 12
    }));

    // 5. Cabeza poligonal facetada mirando al frente y ligeramente hacia su derecha (rotación Y negativa)
    const headStations = [
        { pos: [0.0, 0.00, 0.00],  rx: 0.09, rz: 0.10 },                     // Base mandíbula
        { pos: [0.0, 0.09, 0.03],  rx: 0.13, rz: 0.15, frontPinch: 0.30 },   // Mandíbula y mentón
        { pos: [0.0, 0.20, 0.04],  rx: 0.145, rz: 0.17, frontPinch: 0.25 },  // Pómulos y caballete nasal
        { pos: [0.0, 0.30, 0.02],  rx: 0.15, rz: 0.165 },                    // Frente y cejas
        { pos: [0.0, 0.39, -0.01], rx: 0.11, rz: 0.13 }                      // Bóveda craneal
    ];
    const headGroup = new THREE.Group();
    headGroup.name = "statue-head-group";
    headGroup.position.set(0.0, 1.76, 0.02);
    // Mirada firme hacia el frente (+Z) y ligeramente hacia la derecha de la estatua (-X)
    headGroup.rotation.y = -0.28;
    headGroup.rotation.x = -0.05;
    headGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(headStations, 7), {
        name: "statue-head",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        thresholdAngle: 12
    }));
    figureGroup.add(headGroup);

    // 6. Brazo izquierdo + Mano izquierda abrazando y levantando ligeramente la bandera
    const leftHandGripPos = [0.27, 1.48, 0.28];
    const leftArmStations = [
        { pos: [0.32, 1.52,  0.03], rx: 0.115, rz: 0.115 }, // Hombro izquierdo
        { pos: [0.43, 1.35,  0.14], rx: 0.090, rz: 0.092 }, // Codo izquierdo arqueado para abrazar el asta
        { pos: [0.34, 1.43,  0.24], rx: 0.078, rz: 0.082 }, // Antebrazo izquierdo
        { pos: leftHandGripPos,     rx: 0.092, rz: 0.098 }  // Mano izquierda cerrada sobre el asta
    ];
    figureGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(leftArmStations, 6), {
        name: "statue-left-arm",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 14
    }));

    // Bandera conectada directamente a la mano izquierda y abrazada contra el hombro izquierdo
    const flag = createLowPolyFlag({ poleLength: 2.30 });
    flag.position.set(leftHandGripPos[0], leftHandGripPos[1] - 0.55, leftHandGripPos[2]);
    // Inclinación controlada para que la bandera se eleve oblicuamente sin quedar horizontal
    flag.rotation.z = -0.24;
    flag.rotation.x = 0.14;
    flag.rotation.y = -0.22;
    figureGroup.add(flag);

    // 7. Brazo derecho + Mano derecha sosteniendo el sable apuntando hacia arriba en ángulo contrapicado
    const rightHandGripPos = [-0.46, 1.56, 0.28];
    const rightArmStations = [
        { pos: [-0.32, 1.52, 0.03], rx: 0.115, rz: 0.115 }, // Hombro derecho
        { pos: [-0.45, 1.38, 0.14], rx: 0.090, rz: 0.092 }, // Codo derecho firme
        { pos: [-0.46, 1.48, 0.23], rx: 0.078, rz: 0.082 }, // Antebrazo derecho ascendente
        { pos: rightHandGripPos,    rx: 0.095, rz: 0.098 }  // Mano derecha empuñando el sable
    ];
    figureGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(rightArmStations, 6), {
        name: "statue-right-arm",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 14
    }));

    // Sable conectado exactamente al punto de agarre de la mano derecha en ángulo ascendente contrapicado
    const sword = createLowPolySword();
    sword.position.set(rightHandGripPos[0], rightHandGripPos[1], rightHandGripPos[2]);
    sword.rotation.x = 0.52;  // Inclinado hacia adelante y arriba (contrapicado)
    sword.rotation.z = 0.22;  // Ligera apertura heroica hacia la derecha
    figureGroup.add(sword);

    disableDecorativeRaycast(monumentGroup);
    return monumentGroup;
}

/**
 * 4.2. VALPARAÍSO — Ascensor funicular low-poly (inspirado en la fotografía de referencia adjunta:
 * rieles inclinados con durmientes, bastidor inferior triangular de acero con diagonales '/\' y ruedas,
 * cabina con faldón de paneles exteriores, fachada frontal de puertas dobles con ventanales superiores,
 * 3 ventanales laterales con montantes y techo abovedado arqueado con alero).
 */
function createLowPolyFunicular(options = {}) {
    const funicularGroup = new THREE.Group();
    funicularGroup.name = options.name || "valparaiso-low-poly-funicular";

    // Pendiente de los rieles: más bajo en el frente (+Z, hacia calle Cochrane/plan) y más alto atrás (-Z, hacia el cerro/Serrano)
    const zFront = 1.18;
    const zBack = -1.18;
    const yRailFront = 0.14;
    const yRailBack = 0.92;
    const yCabinFloor = 1.02;
    const cabinHalfW = 0.86;
    const cabinHalfD = 1.02;

    const getRailYAtZ = (z) => {
        const t = (zFront - z) / (zFront - zBack);
        return THREE.MathUtils.lerp(yRailFront, yRailBack, t);
    };

    // 1. Sistema de apoyo y vía inclinada (zócalo + 2 rieles inclinados + durmientes transversales)
    const plinthRings = [
        [[-1.12, 0.00, zFront + 0.14], [1.12, 0.00, zFront + 0.14], [1.12, 0.00, zBack - 0.14], [-1.12, 0.00, zBack - 0.14]],
        [[-1.04, 0.10, zFront + 0.08], [1.04, 0.10, zFront + 0.08], [1.04, yRailBack - 0.08, zBack - 0.08], [-1.04, yRailBack - 0.08, zBack - 0.08]]
    ];
    funicularGroup.add(createPS1LowPolyPart(createLoftedRingsGeometry(plinthRings), {
        name: "funicular-ramp-plinth",
        fillColor: PS1_LOW_POLY_PALETTE.pedestalSurface,
        fillOpacity: 0.34,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePedestal,
        thresholdAngle: 12
    }));

    // Dos vigas de riel inclinadas (izquierda y derecha) + guía de cable central
    [-0.68, 0.0, 0.68].forEach((rx, idx) => {
        const isCenterCable = idx === 1;
        const hw = isCenterCable ? 0.04 : 0.075;
        const hh = isCenterCable ? 0.04 : 0.09;
        const railRings = [
            [[rx - hw, yRailFront, zFront + 0.10], [rx + hw, yRailFront, zFront + 0.10], [rx + hw, yRailFront + hh, zFront + 0.10], [rx - hw, yRailFront + hh, zFront + 0.10]],
            [[rx - hw, yRailBack,  zBack - 0.10],  [rx + hw, yRailBack,  zBack - 0.10],  [rx + hw, yRailBack + hh,  zBack - 0.10],  [rx - hw, yRailBack + hh,  zBack - 0.10]]
        ];
        funicularGroup.add(createPS1LowPolyPart(createLoftedRingsGeometry(railRings), {
            name: isCenterCable ? "funicular-cable-guide" : `funicular-rail-${idx}`,
            fillColor: PS1_LOW_POLY_PALETTE.darkFrameSurface,
            fillOpacity: 0.48,
            edgeColor: PS1_LOW_POLY_PALETTE.edgeSecondary,
            thresholdAngle: 12
        }));
    });

    // 2. Bastidor inferior triangular (cuña estructural bajo la cabina horizontal, fiel a la fotografía)
    const zTrussFront = cabinHalfD * 0.94;
    const zTrussBack = -cabinHalfD * 0.94;
    const yTrussBottomFront = getRailYAtZ(zTrussFront) + 0.08;
    const yTrussBottomBack = getRailYAtZ(zTrussBack) + 0.08;
    const xTruss = cabinHalfW * 0.88;

    // Volumen envolvente en cuña del chasis inferior
    const wedgeRings = [
        [[-xTruss, yTrussBottomFront, zTrussFront], [xTruss, yTrussBottomFront, zTrussFront], [xTruss, yCabinFloor, zTrussFront], [-xTruss, yCabinFloor, zTrussFront]],
        [[-xTruss, yTrussBottomBack,  zTrussBack],  [xTruss, yTrussBottomBack,  zTrussBack],  [xTruss, yCabinFloor, zTrussBack],  [-xTruss, yCabinFloor, zTrussBack]]
    ];
    funicularGroup.add(createPS1LowPolyPart(createLoftedRingsGeometry(wedgeRings), {
        name: "funicular-undercarriage-wedge",
        fillColor: PS1_LOW_POLY_PALETTE.darkFrameSurface,
        fillOpacity: 0.34,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 10
    }));

    // Puntales diagonales frontales '/\' y poste central característicos de la estructura negra en la fotografía
    const addStrut = (pA, pB, radius, name) => {
        const geo = createArticulatedLimbGeometry([
            { pos: pA, rx: radius, rz: radius },
            { pos: pB, rx: radius, rz: radius }
        ], 4);
        funicularGroup.add(createPS1LowPolyPart(geo, {
            name,
            fillColor: PS1_LOW_POLY_PALETTE.darkFrameSurface,
            fillOpacity: 0.52,
            edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
            thresholdAngle: 10
        }));
    };

    // Diagonales frontales '/\' y travesaño horizontal del bastidor
    addStrut([-xTruss * 0.92, yTrussBottomFront + 0.04, zTrussFront], [-0.05, yCabinFloor - 0.03, zTrussFront], 0.055, "truss-front-diag-left");
    addStrut([ xTruss * 0.92, yTrussBottomFront + 0.04, zTrussFront], [ 0.05, yCabinFloor - 0.03, zTrussFront], 0.055, "truss-front-diag-right");
    addStrut([ 0.0, yTrussBottomFront + 0.04, zTrussFront], [0.0, yCabinFloor - 0.03, zTrussFront], 0.050, "truss-front-center-post");
    // Diagonales laterales del chasis
    [-xTruss, xTruss].forEach((sx, sIdx) => {
        const yMid = (yTrussBottomFront + yTrussBottomBack) * 0.5;
        addStrut([sx, yTrussBottomFront + 0.05, zTrussFront], [sx, yCabinFloor - 0.03, 0.0], 0.048, `truss-side-diag-a-${sIdx}`);
        addStrut([sx, yMid, 0.0], [sx, yCabinFloor - 0.03, zTrussBack], 0.048, `truss-side-diag-b-${sIdx}`);
    });

    // 4 Ruedas poligonales apoyadas sobre los rieles inclinados
    [zTrussFront - 0.08, zTrussBack + 0.08].forEach((wz, zIdx) => {
        const wy = getRailYAtZ(wz) + 0.09;
        [-0.68, 0.68].forEach((wx, xIdx) => {
            const wheelGeo = createArticulatedLimbGeometry([
                { pos: [wx - 0.05, wy, wz], rx: 0.11, rz: 0.11 },
                { pos: [wx + 0.05, wy, wz], rx: 0.11, rz: 0.11 }
            ], 8);
            funicularGroup.add(createPS1LowPolyPart(wheelGeo, {
                name: `funicular-wheel-${zIdx}-${xIdx}`,
                fillColor: PS1_LOW_POLY_PALETTE.darkFrameSurface,
                fillOpacity: 0.55,
                edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
                thresholdAngle: 15
            }));
        });
    });

    // 3. Cuerpo de la cabina: paneles exteriores inferiores (faldón blanco de la fotografía)
    const yWaist = yCabinFloor + 0.54;
    const yRoofBase = yCabinFloor + 1.30;

    const lowerBodyRings = [
        [[-cabinHalfW, yCabinFloor, -cabinHalfD], [cabinHalfW, yCabinFloor, -cabinHalfD], [cabinHalfW, yCabinFloor, cabinHalfD], [-cabinHalfW, yCabinFloor, cabinHalfD]],
        [[-cabinHalfW, yWaist,      -cabinHalfD], [cabinHalfW, yWaist,      -cabinHalfD], [cabinHalfW, yWaist,      cabinHalfD], [-cabinHalfW, yWaist,      cabinHalfD]]
    ];
    funicularGroup.add(createPS1LowPolyPart(createLoftedRingsGeometry(lowerBodyRings), {
        name: "funicular-cabin-lower-panels",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 12
    }));

    // 4. Núcleo interior translúcido de ventanales (cristales retraídos respecto a los pilares y marcos exteriores)
    const glassW = cabinHalfW - 0.055;
    const glassD = cabinHalfD - 0.055;
    const glassRings = [
        [[-glassW, yWaist + 0.02, -glassD], [glassW, yWaist + 0.02, -glassD], [glassW, yWaist + 0.02, glassD], [-glassW, yWaist + 0.02, glassD]],
        [[-glassW, yRoofBase - 0.02, -glassD], [glassW, yRoofBase - 0.02, -glassD], [glassW, yRoofBase - 0.02, glassD], [-glassW, yRoofBase - 0.02, glassD]]
    ];
    funicularGroup.add(createPS1LowPolyPart(createLoftedRingsGeometry(glassRings), {
        name: "funicular-window-core",
        fillColor: PS1_LOW_POLY_PALETTE.glassSurface,
        fillOpacity: 0.24,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeSecondary,
        edgeOpacity: 0.72,
        thresholdAngle: 12
    }));

    // 5. Pilares estructurales, montantes de las 3 ventanas laterales y puertas dobles frontales (como en la foto)
    // 4 pilares de esquina + 2 montantes intermedios por cada costado lateral (dividiendo el lateral en 3 ventanas)
    const sideMullionZ = [-cabinHalfD + 0.05, -cabinHalfD * 0.33, cabinHalfD * 0.33, cabinHalfD - 0.05];
    [-cabinHalfW, cabinHalfW].forEach((sideX, sIdx) => {
        sideMullionZ.forEach((mz, mIdx) => {
            addStrut([sideX, yWaist, mz], [sideX, yRoofBase, mz], 0.045, `cabin-side-pillar-${sIdx}-${mIdx}`);
        });
    });

    // Fachada frontal y trasera: puertas dobles centrales (3 montantes centrales + paneles inferiores de puerta)
    [cabinHalfD, -cabinHalfD].forEach((faceZ, fIdx) => {
        [-cabinHalfW * 0.42, 0.0, cabinHalfW * 0.42].forEach((mx, mIdx) => {
            const yStart = (mIdx === 1 || Math.abs(mx) < 0.5) ? yCabinFloor + 0.03 : yWaist;
            addStrut([mx, yStart, faceZ], [mx, yRoofBase, faceZ], 0.042, `cabin-door-mullion-${fIdx}-${mIdx}`);
        });
    });

    // 6. Techo arqueado (bóveda rebajada poligonal con alero perimetral, característica del Ascensor en la foto)
    const roofOverhangW = cabinHalfW + 0.08;
    const roofOverhangD = cabinHalfD + 0.08;
    const makeArchProfile = (zCoord, extraY = 0) => [
        [-roofOverhangW,        yRoofBase + extraY,        zCoord],
        [-roofOverhangW * 0.62, yRoofBase + 0.14 + extraY, zCoord],
        [-roofOverhangW * 0.22, yRoofBase + 0.22 + extraY, zCoord],
        [ roofOverhangW * 0.22, yRoofBase + 0.22 + extraY, zCoord],
        [ roofOverhangW * 0.62, yRoofBase + 0.14 + extraY, zCoord],
        [ roofOverhangW,        yRoofBase + extraY,        zCoord],
        [ roofOverhangW,        yRoofBase - 0.05,          zCoord],
        [-roofOverhangW,        yRoofBase - 0.05,          zCoord]
    ];

    const roofGeo = createLoftedRingsGeometry([
        makeArchProfile(-roofOverhangD, 0.0),
        makeArchProfile(0.0, 0.02),
        makeArchProfile(roofOverhangD, 0.0)
    ]);
    funicularGroup.add(createPS1LowPolyPart(roofGeo, {
        name: "funicular-arched-roof",
        fillColor: PS1_LOW_POLY_PALETTE.accentSurface,
        fillOpacity: 0.44,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        edgeOpacity: 0.92,
        thresholdAngle: 10
    }));

    disableDecorativeRaycast(funicularGroup);
    return funicularGroup;
}

// Caché de geometrías compartidas para la Fuente de Plaza Echaurren (reutilizada entre Valparaíso y Buenos Aires)
let SHARED_FOUNTAIN_GEOMETRIES = null;

function getOrBuildSharedFountainGeometries() {
    if (SHARED_FOUNTAIN_GEOMETRIES) {
        return SHARED_FOUNTAIN_GEOMETRIES;
    }

    const radialSegs = 10; // Decágono low-poly retro

    // 1. Base circular y primer nivel inferior (el más ancho: radio 1.25, con borde perfilado y cuenco interior)
    const lowerBasinGeo = createPolygonalLatheGeometry([
        [0.02, 0.00],
        [1.26, 0.00],
        [1.26, 0.14],
        [1.14, 0.20],
        [1.22, 0.38],
        [1.30, 0.46],
        [1.30, 0.56],
        [1.15, 0.56],
        [1.06, 0.26],
        [0.42, 0.24]
    ], radialSegs);

    // Agua translúcida del primer nivel
    const lowerWaterGeo = createPolygonalLatheGeometry([
        [0.40, 0.46],
        [1.16, 0.46],
        [1.16, 0.49],
        [0.40, 0.49]
    ], radialSegs);

    // 2. Segundo nivel intermedio (tamaño medio: radio 0.80, perfil de copa poligonal con labio y cavidad)
    const midBasinGeo = createPolygonalLatheGeometry([
        [0.24, 0.96],
        [0.52, 1.06],
        [0.76, 1.24],
        [0.82, 1.32],
        [0.82, 1.40],
        [0.71, 1.40],
        [0.64, 1.18],
        [0.22, 1.16]
    ], radialSegs);

    const midWaterGeo = createPolygonalLatheGeometry([
        [0.22, 1.33],
        [0.72, 1.33],
        [0.72, 1.36],
        [0.22, 1.36]
    ], radialSegs);

    // 3. Tercer nivel superior (el más pequeño: radio 0.46, perfil de cáliz superior)
    const topBasinGeo = createPolygonalLatheGeometry([
        [0.15, 1.78],
        [0.34, 1.88],
        [0.46, 2.00],
        [0.50, 2.06],
        [0.50, 2.12],
        [0.41, 2.12],
        [0.35, 1.96],
        [0.12, 1.95]
    ], radialSegs);

    const topWaterGeo = createPolygonalLatheGeometry([
        [0.11, 2.06],
        [0.42, 2.06],
        [0.42, 2.09],
        [0.11, 2.09]
    ], radialSegs);

    // 4. Estructura central que conecta los tres niveles y remate superior
    const centralColumnGeo = createPolygonalLatheGeometry([
        [0.02, 0.22],
        [0.44, 0.22],
        [0.38, 0.56],
        [0.26, 0.76],
        [0.32, 0.96],
        [0.24, 1.16],
        [0.24, 1.44],
        [0.16, 1.62],
        [0.20, 1.80],
        [0.13, 1.96],
        [0.14, 2.16],
        [0.20, 2.28],
        [0.09, 2.44],
        [0.01, 2.58]
    ], 8);

    // 5. Soportes / contrafuertes radiales poligonales entre la columna central y las tazas
    const buttressGeos = [];
    for (let k = 0; k < 4; k++) {
        const angle = (k / 4) * Math.PI * 2;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const perpX = -sinA * 0.055;
        const perpZ = cosA * 0.055;

        const finProfile = [
            { r: 0.34, y: 0.52 },
            { r: 0.54, y: 0.72 },
            { r: 0.48, y: 0.98 },
            { r: 0.26, y: 1.06 }
        ];
        const ringA = finProfile.map((p) => [cosA * p.r - perpX, p.y, sinA * p.r - perpZ]);
        const ringB = finProfile.map((p) => [cosA * p.r + perpX, p.y, sinA * p.r + perpZ]);
        buttressGeos.push(createLoftedRingsGeometry([ringA, ringB]));
    }

    SHARED_FOUNTAIN_GEOMETRIES = {
        lowerBasinGeo,
        lowerWaterGeo,
        midBasinGeo,
        midWaterGeo,
        topBasinGeo,
        topWaterGeo,
        centralColumnGeo,
        buttressGeos
    };
    return SHARED_FOUNTAIN_GEOMETRIES;
}

/**
 * 4.3 (Valparaíso - Plaza Echaurren) y 5.2 (Buenos Aires - Recuadro central):
 * Fuente circular monumental de tres niveles progresivamente más pequeños de abajo hacia arriba.
 * Reutiliza exactamente las mismas geometrías compartidas en ambas ciudades.
 */
function createLowPolyFountain(options = {}) {
    const fountainGroup = new THREE.Group();
    fountainGroup.name = options.name || "shared-low-poly-fountain";

    const geos = getOrBuildSharedFountainGeometries();

    // Tazas poligonales de los 3 niveles
    fountainGroup.add(createPS1LowPolyPart(geos.lowerBasinGeo, {
        name: "fountain-tier1-lower-basin",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 12
    }));

    fountainGroup.add(createPS1LowPolyPart(geos.midBasinGeo, {
        name: "fountain-tier2-middle-basin",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 12
    }));

    fountainGroup.add(createPS1LowPolyPart(geos.topBasinGeo, {
        name: "fountain-tier3-upper-basin",
        fillColor: PS1_LOW_POLY_PALETTE.accentSurface,
        fillOpacity: 0.44,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        thresholdAngle: 12
    }));

    // Columna central y contrafuertes radiales
    fountainGroup.add(createPS1LowPolyPart(geos.centralColumnGeo, {
        name: "fountain-central-column",
        fillColor: PS1_LOW_POLY_PALETTE.structureSurface,
        fillOpacity: 0.44,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        thresholdAngle: 14
    }));

    geos.buttressGeos.forEach((bGeo, idx) => {
        fountainGroup.add(createPS1LowPolyPart(bGeo, {
            name: `fountain-radial-support-${idx}`,
            fillColor: PS1_LOW_POLY_PALETTE.pedestalSurface,
            fillOpacity: 0.40,
            edgeColor: PS1_LOW_POLY_PALETTE.edgeSecondary,
            thresholdAngle: 10
        }));
    });

    // Espejos de agua poligonales sencillos y translúcidos en los 3 niveles
    [
        { geo: geos.lowerWaterGeo, name: "fountain-water-tier1" },
        { geo: geos.midWaterGeo,   name: "fountain-water-tier2" },
        { geo: geos.topWaterGeo,   name: "fountain-water-tier3" }
    ].forEach((w) => {
        fountainGroup.add(createPS1LowPolyPart(w.geo, {
            name: w.name,
            fillColor: PS1_LOW_POLY_PALETTE.waterSurface,
            fillOpacity: 0.28,
            edgeColor: PS1_LOW_POLY_PALETTE.edgeSecondary,
            edgeOpacity: 0.65,
            thresholdAngle: 16
        }));
    });

    disableDecorativeRaycast(fountainGroup);
    return fountainGroup;
}

/**
 * 5.1. BUENOS AIRES — Recuadro izquierdo (entre Lavalle y Tucumán, al norte de Libertad):
 * Estatua de dos personas (pareja de bailarines sobre base circular poligonal, reproduciendo
 * fielmente la pose de la fotografía adjunta: figura izquierda arrodillada sobre su rodilla derecha,
 * pierna izquierda en ángulo de 90°, mirando hacia arriba y sosteniendo con ambas manos la cintura
 * de la bailarina; figura derecha en punta sobre su pierna derecha, pierna izquierda extendida alta
 * en arabesque diagonal hacia arriba-derecha, tutú poligonal inclinado, torso arqueado hacia la
 * figura izquierda, cabeza con rodete y ambos brazos elevados en arco sobre la cabeza).
 */
function createLowPolyTwoPersonStatue(options = {}) {
    const statueGroup = new THREE.Group();
    statueGroup.name = options.name || "buenos-aires-two-person-statue";

    // 1. Pedestal circular/decagonal bajo como en la fotografía de referencia
    const pedestal = createLowPolyPedestal({
        name: "dancers-pedestal",
        sides: 10,
        baseRadius: 1.18,
        height: 0.42
    });
    statueGroup.add(pedestal);
    const topY = pedestal.userData.topY || 0.42;

    const figuresRoot = new THREE.Group();
    figuresRoot.name = "dancers-figures-root";
    figuresRoot.position.set(0, topY, 0);
    statueGroup.add(figuresRoot);

    // ==========================================================
    // FIGURA 1 (IZQUIERDA): BAILARÍN ARRODILLADO SOSTENIENDO A LA BAILARINA
    // ==========================================================
    const maleGroup = new THREE.Group();
    maleGroup.name = "left-kneeling-figure";
    figuresRoot.add(maleGroup);

    // Pierna derecha arrodillada hacia atrás-izquierda (empeine y tibia apoyados sobre el pedestal)
    const maleKneelingLeg = [
        { pos: [-0.98, 0.06, -0.05], rx: 0.065, rz: 0.11 },  // Pie derecho extendido atrás-izquierda
        { pos: [-0.74, 0.08, -0.04], rx: 0.070, rz: 0.075 }, // Tobillo derecho
        { pos: [-0.30, 0.10, -0.02], rx: 0.095, rz: 0.095 }, // Rodilla derecha apoyada en la base
        { pos: [-0.26, 0.36, -0.01], rx: 0.120, rz: 0.115 }, // Muslo derecho ascendente
        { pos: [-0.22, 0.62,  0.00], rx: 0.135, rz: 0.130 }  // Cadera
    ];
    maleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(maleKneelingLeg, 6), {
        name: "male-kneeling-right-leg",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 14
    }));

    // Pierna izquierda adelantada en ángulo de 90° hacia la derecha (muslo horizontal, tibia vertical, pie apoyado)
    const maleFrontLeg = [
        { pos: [-0.20, 0.62, 0.04], rx: 0.135, rz: 0.130 }, // Cadera izquierda
        { pos: [ 0.06, 0.61, 0.07], rx: 0.120, rz: 0.115 }, // Medio muslo horizontal
        { pos: [ 0.30, 0.58, 0.09], rx: 0.098, rz: 0.098 }, // Rodilla izquierda en 90°
        { pos: [ 0.32, 0.31, 0.09], rx: 0.090, rz: 0.088 }, // Pantorrilla izquierda vertical
        { pos: [ 0.33, 0.09, 0.09], rx: 0.072, rz: 0.075 }, // Tobillo izquierdo
        { pos: [ 0.42, 0.04, 0.10], rx: 0.078, rz: 0.110 }  // Pie izquierdo plantado en la base
    ];
    maleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(maleFrontLeg, 6), {
        name: "male-front-left-leg",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 14
    }));

    // Torso, hombros, cuello y cabeza erguida mirando hacia arriba a la bailarina
    const maleTorso = [
        { pos: [-0.23, 0.60, 0.01], rx: 0.16, rz: 0.17 }, // Pelvis
        { pos: [-0.27, 0.84, 0.01], rx: 0.15, rz: 0.16 }, // Cintura
        { pos: [-0.31, 1.12, 0.01], rx: 0.19, rz: 0.22 }, // Pecho / dorsal ligeramente arqueado atrás
        { pos: [-0.29, 1.26, 0.01], rx: 0.12, rz: 0.14 }, // Base cuello
        { pos: [-0.27, 1.38, 0.01], rx: 0.085, rz: 0.09 }, // Cuello
        { pos: [-0.23, 1.50, 0.01], rx: 0.125, rz: 0.14 }, // Mandíbula / rostro inclinado hacia arriba
        { pos: [-0.30, 1.62, 0.01], rx: 0.130, rz: 0.135 } // Cráneo
    ];
    maleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(maleTorso, 7), {
        name: "male-torso-and-head",
        fillColor: PS1_LOW_POLY_PALETTE.garmentSurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 12
    }));

    // Ambos brazos del bailarín extendidos hacia adelante-derecha sujetando la cintura/cadera de la bailarina
    [0.16, -0.14].forEach((zSide, idx) => {
        const armStations = [
            { pos: [-0.29, 1.16, zSide],        rx: 0.095, rz: 0.095 }, // Hombro
            { pos: [-0.04, 1.12, zSide * 0.92], rx: 0.080, rz: 0.082 }, // Codo extendido
            { pos: [ 0.20, 1.24, zSide * 0.68], rx: 0.070, rz: 0.072 }, // Antebrazo
            { pos: [ 0.30, 1.32, zSide * 0.52], rx: 0.082, rz: 0.085 }  // Mano en contacto con la cintura de la bailarina
        ];
        maleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(armStations, 6), {
            name: `male-arm-${idx}`,
            fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
            fillOpacity: 0.40,
            edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
            thresholdAngle: 14
        }));
    });

    // ==========================================================
    // FIGURA 2 (DERECHA): BAILARINA EN PUNTA Y ARABESQUE ALTO
    // ==========================================================
    const femaleGroup = new THREE.Group();
    femaleGroup.name = "right-arabesque-ballerina";
    figuresRoot.add(femaleGroup);

    // Pierna de apoyo (derecha) vertical en punta (en pointe) sobre el pedestal
    const femaleSupportLeg = [
        { pos: [0.46, 0.02, -0.04], rx: 0.045, rz: 0.050 }, // Punta del pie sobre la base
        { pos: [0.45, 0.18, -0.04], rx: 0.062, rz: 0.065 }, // Tobillo en punta
        { pos: [0.44, 0.54, -0.03], rx: 0.088, rz: 0.090 }, // Pantorrilla
        { pos: [0.42, 0.88, -0.02], rx: 0.084, rz: 0.086 }, // Rodilla
        { pos: [0.39, 1.28, -0.01], rx: 0.118, rz: 0.120 }  // Cadera / pelvis
    ];
    femaleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(femaleSupportLeg, 6), {
        name: "female-supporting-leg",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 14
    }));

    // Pierna izquierda elevada en diagonal alta (~48° hacia arriba y a la derecha, como en la fotografía)
    const femaleArabesqueLeg = [
        { pos: [0.40, 1.32, 0.01], rx: 0.118, rz: 0.118 }, // Cadera
        { pos: [0.68, 1.60, 0.02], rx: 0.102, rz: 0.102 }, // Muslo elevado
        { pos: [0.94, 1.86, 0.02], rx: 0.082, rz: 0.082 }, // Rodilla extendida
        { pos: [1.18, 2.11, 0.02], rx: 0.066, rz: 0.066 }, // Pantorrilla / tobillo
        { pos: [1.34, 2.27, 0.02], rx: 0.036, rz: 0.042 }  // Empeine y punta extendida en el aire
    ];
    femaleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(femaleArabesqueLeg, 6), {
        name: "female-raised-arabesque-leg",
        fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
        fillOpacity: 0.40,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        thresholdAngle: 14
    }));

    // Falda / Tutú poligonal plisado e inclinado alrededor de la cintura/cadera (punto de unión con las manos del bailarín)
    const tutuSides = 10;
    const tutuInnerRing = [];
    const tutuOuterRing = [];
    for (let s = 0; s < tutuSides; s++) {
        const a = (s / tutuSides) * Math.PI * 2;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const pleat = (s % 2 === 0) ? 1.06 : 0.90;
        tutuInnerRing.push([0.36 + cosA * 0.14, 1.36 + cosA * 0.06, sinA * 0.14]);
        tutuOuterRing.push([0.42 + cosA * 0.36 * pleat, 1.24 + cosA * 0.22, sinA * 0.36 * pleat]);
    }
    femaleGroup.add(createPS1LowPolyPart(createLoftedRingsGeometry([tutuInnerRing, tutuOuterRing]), {
        name: "female-polygonal-tutu",
        fillColor: PS1_LOW_POLY_PALETTE.accentSurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
        thresholdAngle: 10
    }));

    // Torso, cuello, cabeza inclinada hacia el bailarín y rodete de ballet
    const femaleTorsoAndHead = [
        { pos: [0.36, 1.34, 0.00], rx: 0.13, rz: 0.14 },  // Cintura
        { pos: [0.22, 1.54, 0.00], rx: 0.15, rz: 0.17 },  // Torso arqueado hacia la izquierda
        { pos: [0.06, 1.74, 0.00], rx: 0.16, rz: 0.19 },  // Hombros
        { pos: [-0.02, 1.86, 0.00], rx: 0.075, rz: 0.08 }, // Cuello esbelto
        { pos: [-0.11, 1.98, 0.00], rx: 0.115, rz: 0.12 }, // Rostro mirando hacia el bailarín
        { pos: [-0.04, 2.10, 0.00], rx: 0.115, rz: 0.12 }, // Cráneo
        { pos: [ 0.04, 2.15, 0.00], rx: 0.062, rz: 0.062 } // Rodete de bailarina
    ];
    femaleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(femaleTorsoAndHead, 7), {
        name: "female-torso-and-head",
        fillColor: PS1_LOW_POLY_PALETTE.garmentSurface,
        fillOpacity: 0.42,
        edgeColor: PS1_LOW_POLY_PALETTE.edgePrimary,
        thresholdAngle: 12
    }));

    // Ambos brazos de la bailarina elevados en arco grácil por encima de su cabeza hacia adelante-derecha
    [0.14, -0.14].forEach((zSide, idx) => {
        const armArc = [
            { pos: [0.06, 1.74, zSide],        rx: 0.076, rz: 0.076 }, // Hombro
            { pos: [0.18, 2.02, zSide * 0.85], rx: 0.064, rz: 0.064 }, // Codo elevado
            { pos: [0.36, 2.22, zSide * 0.65], rx: 0.054, rz: 0.054 }, // Muñeca
            { pos: [0.50, 2.28, zSide * 0.48], rx: 0.042, rz: 0.055 }  // Mano estilizada en arco
        ];
        femaleGroup.add(createPS1LowPolyPart(createArticulatedLimbGeometry(armArc, 6), {
            name: `female-raised-arm-${idx}`,
            fillColor: PS1_LOW_POLY_PALETTE.bodySurface,
            fillOpacity: 0.40,
            edgeColor: PS1_LOW_POLY_PALETTE.edgeAccent,
            thresholdAngle: 14
        }));
    });

    disableDecorativeRaycast(statueGroup);
    return statueGroup;
}

/**
 * Registra los límites espaciales reales de una cuadra a partir de su geometría `innerMesh`
 * para posicionar y escalar con precisión matemática los modelos 3D sin valores arbitrarios.
 */
function createBlockSpatialDescriptor(id, innerMesh, outerW, outerD, innerW, innerD, surfaceY, meta = {}) {
    innerMesh.geometry.computeBoundingBox();
    const bbox = innerMesh.geometry.boundingBox;
    const center = new THREE.Vector3();
    bbox.getCenter(center);

    return {
        id,
        mesh: innerMesh,
        center: { x: center.x, y: surfaceY, z: center.z },
        surfaceY,
        innerBounds: {
            minX: bbox.min.x,
            maxX: bbox.max.x,
            minZ: bbox.min.z,
            maxZ: bbox.max.z,
            width: innerW,
            depth: innerD
        },
        outerBounds: {
            minX: center.x - outerW * 0.5,
            maxX: center.x + outerW * 0.5,
            minZ: center.z - outerD * 0.5,
            maxZ: center.z + outerD * 0.5,
            width: outerW,
            depth: outerD
        },
        meta
    };
}

/**
 * Posiciona y escala un modelo 3D low-poly dentro de una cuadra utilizando los límites espaciales
 * reales de su geometría, manteniendo un margen visual respecto a los bordes de la cuadra y
 * apoyando firmemente su base sobre la superficie (Sección 6).
 */
function mountLowPolyModelInBlock(parentGroup, modelGroup, blockDescriptor, options = {}) {
    if (!parentGroup || !modelGroup || !blockDescriptor) return null;

    // Orientación previa antes de medir la caja envolvente 3D
    if (options.rotationY !== undefined) {
        modelGroup.rotation.y = options.rotationY;
    }

    modelGroup.position.set(0, 0, 0);
    modelGroup.scale.set(1, 1, 1);
    modelGroup.updateMatrixWorld(true);

    const rawBox = new THREE.Box3().setFromObject(modelGroup);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    rawBox.getSize(rawSize);
    rawBox.getCenter(rawCenter);

    // Determinar el espacio disponible dentro de la superficie interior de la cuadra (o sub-tramo libre de bandas)
    const effectiveInnerW = options.availableWidth !== undefined
        ? Math.min(blockDescriptor.innerBounds.width, options.availableWidth)
        : blockDescriptor.innerBounds.width;
    const effectiveInnerD = options.availableDepth !== undefined
        ? Math.min(blockDescriptor.innerBounds.depth, options.availableDepth)
        : blockDescriptor.innerBounds.depth;

    const marginRatio = options.marginRatio !== undefined ? options.marginRatio : 0.76;
    const maxFootprintW = effectiveInnerW * marginRatio;
    const maxFootprintD = effectiveInnerD * marginRatio;
    const maxHeight = options.maxHeight !== undefined ? options.maxHeight : 4.2;

    const scaleX = rawSize.x > 1e-4 ? (maxFootprintW / rawSize.x) : 1.0;
    const scaleZ = rawSize.z > 1e-4 ? (maxFootprintD / rawSize.z) : 1.0;
    const scaleY = rawSize.y > 1e-4 ? (maxHeight / rawSize.y) : 1.0;

    const uniformScale = Math.min(scaleX, scaleZ, scaleY);
    modelGroup.scale.setScalar(uniformScale);

    const targetX = options.centerX !== undefined ? options.centerX : blockDescriptor.center.x;
    const targetZ = options.centerZ !== undefined ? options.centerZ : blockDescriptor.center.z;
    const surfaceY = blockDescriptor.surfaceY;

    // Alinear el centro horizontal de la base y apoyar exactamente el punto inferior (min.y) sobre la superficie de la cuadra
    const offsetX = -rawCenter.x * uniformScale;
    const offsetZ = -rawCenter.z * uniformScale;
    const baseLiftY = -rawBox.min.y * uniformScale + 0.005;

    modelGroup.position.set(targetX + offsetX, surfaceY + baseLiftY, targetZ + offsetZ);
    modelGroup.updateMatrixWorld(true);

    disableDecorativeRaycast(modelGroup);
    parentGroup.add(modelGroup);
    return modelGroup;
}

/**
 * Posiciona y escala un modelo 3D wireframe tomando como referencia directa las coordenadas 3D
 * y las dimensiones reales de la etiqueta (landmark) existente, ubicándolo fuera de la superficie
 * principal del mapa y manteniendo una separación visual limpia respecto al texto (Sección 1).
 */
function mountLowPolyModelAtLandmark(parentGroup, modelGroup, landmarkDescriptor, options = {}) {
    if (!parentGroup || !modelGroup || !landmarkDescriptor) return null;

    if (options.rotationY !== undefined) {
        modelGroup.rotation.y = options.rotationY;
    }

    modelGroup.position.set(0, 0, 0);
    modelGroup.scale.set(1, 1, 1);
    modelGroup.updateMatrixWorld(true);

    const rawBox = new THREE.Box3().setFromObject(modelGroup);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    rawBox.getSize(rawSize);
    rawBox.getCenter(rawCenter);

    const targetFootprintW = options.targetWidth !== undefined ? options.targetWidth : 2.55;
    const targetFootprintD = options.targetDepth !== undefined ? options.targetDepth : 2.55;
    const maxHeight = options.maxHeight !== undefined ? options.maxHeight : 2.95;

    const scaleX = rawSize.x > 1e-4 ? (targetFootprintW / rawSize.x) : 1.0;
    const scaleZ = rawSize.z > 1e-4 ? (targetFootprintD / rawSize.z) : 1.0;
    const scaleY = rawSize.y > 1e-4 ? (maxHeight / rawSize.y) : 1.0;

    const uniformScale = Math.min(scaleX, scaleZ, scaleY);
    modelGroup.scale.setScalar(uniformScale);

    const scaledHalfW = (rawSize.x * uniformScale) * 0.5;
    const scaledHalfD = (rawSize.z * uniformScale) * 0.5;

    const dirX = options.outwardDirX !== undefined ? options.outwardDirX : 0;
    const dirZ = options.outwardDirZ !== undefined ? options.outwardDirZ : -1;
    const separation = options.separation !== undefined ? options.separation : 0.62;

    // Calcular el desplazamiento desde el centro real de la etiqueta hacia afuera del mapa
    // usando las semidimensiones reales del plano de texto en el mundo y del modelo escalado
    const labelHalfExtentX = (landmarkDescriptor.worldWidth || landmarkDescriptor.size || 0.86) * 0.5;
    const labelHalfExtentZ = (landmarkDescriptor.worldDepth || landmarkDescriptor.size || 0.86) * 0.5;

    const anchorX = landmarkDescriptor.x + dirX * (labelHalfExtentX + separation + scaledHalfW);
    const anchorZ = landmarkDescriptor.z + dirZ * (labelHalfExtentZ + separation + scaledHalfD);
    const surfaceY = options.surfaceY !== undefined
        ? options.surfaceY
        : (landmarkDescriptor.y !== undefined ? landmarkDescriptor.y : -0.08);

    const offsetX = -rawCenter.x * uniformScale;
    const offsetZ = -rawCenter.z * uniformScale;
    const baseLiftY = -rawBox.min.y * uniformScale + 0.004;

    modelGroup.position.set(anchorX + offsetX, surfaceY + baseLiftY, anchorZ + offsetZ);
    modelGroup.updateMatrixWorld(true);

    disableDecorativeRaycast(modelGroup);
    parentGroup.add(modelGroup);
    return modelGroup;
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

    const linePositions = [];
    const halfW = width * 0.5;
    const halfD = depth * 0.5;

    // Contorno perimetral limpio del mapa (sin líneas grises de cuadrícula atravesando calles, bloques o cruces de cebra)
    const topZ = -halfD - 1.8;
    const botZ = halfD + 1.8;
    const leftX = -halfW - 1.8;
    const rightX = halfW + 1.8;
    const yPerimeter = 0.003;
    linePositions.push(
        leftX, yPerimeter, topZ, rightX, yPerimeter, topZ,
        leftX, yPerimeter, botZ, rightX, yPerimeter, botZ
    );

    const darkBlockMat = new THREE.MeshStandardMaterial({ color: recuadroDarkColor, roughness: 0.88, metalness: 0.04 });
    const midBlockMat = new THREE.MeshStandardMaterial({ color: recuadroMidColor, roughness: 0.85, metalness: 0.05 });

    const cellW = width / columns;
    const cellD = depth / rows;
    const startX = -halfW + cellW * 0.5;
    const startZ = -halfD + cellD * 0.5;

    const blocksByCoordKey = new Map();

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
            innerMesh.name = `ba-cuadra-r${r}-c${c}`;
            innerMesh.receiveShadow = true;
            surfaceGroup.add(innerMesh);

            const blockKey = `r${r}-c${c}`;
            blocksByCoordKey.set(
                blockKey,
                createBlockSpatialDescriptor(
                    blockKey,
                    innerMesh,
                    recuadroOuterSize,
                    recuadroOuterSize,
                    recuadroInnerSize,
                    recuadroInnerSize,
                    recuadroDepth,
                    { row: r, col: c, isHighlight: isMidRowHighlight }
                )
            );
        }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    surfaceGroup.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: gridColor })));

    // ==========================================================
    // MONUMENTOS 3D LOW-POLY DE BUENOS AIRES (Sección 5)
    // Referencia Sur: Calle Libertad (z = +5.0). Fila central de recuadros destacados: r = 1 (cz = 0.0, entre Talcahuano y Libertad).
    // - Recuadro izquierdo (r = 1, c = 1): limita con Lavalle (x = -10.0) a la izquierda y Tucumán (x = 0.0) a la derecha -> cx = -5.0, cz = 0.0.
    // - Recuadro central   (r = 1, c = 2): limita con Tucumán (x =  0.0) a la izquierda y Viamonte (x = +10.0) a la derecha -> cx = +5.0, cz = 0.0.
    // ==========================================================
    const baMonumentsGroup = new THREE.Group();
    baMonumentsGroup.name = "buenos-aires-low-poly-monuments";
    surfaceGroup.add(baMonumentsGroup);

    // 5.1. Recuadro izquierdo (r1-c1, entre Lavalle y Tucumán): Estatua de dos personas
    const baLeftBlock = blocksByCoordKey.get("r1-c1");
    if (baLeftBlock) {
        const twoPersonStatue = createLowPolyTwoPersonStatue({
            name: "ba-monumento-dos-personas"
        });
        mountLowPolyModelInBlock(baMonumentsGroup, twoPersonStatue, baLeftBlock, {
            marginRatio: 0.76,
            maxHeight: 3.65,
            rotationY: 0
        });
    }

    // 5.2. Recuadro central (r1-c2, entre Tucumán y Viamonte): Fuente de Plaza Echaurren (geometría compartida con Valparaíso)
    const baCenterBlock = blocksByCoordKey.get("r1-c2");
    if (baCenterBlock) {
        const baFountain = createLowPolyFountain({
            name: "ba-fuente-plaza-echaurren"
        });
        mountLowPolyModelInBlock(baMonumentsGroup, baFountain, baCenterBlock, {
            marginRatio: 0.72,
            maxHeight: 3.30,
            rotationY: 0
        });
    }

    // 5.3. Recuadro derecho (r1-c3, entre Viamonte x = +10.0 y Av. Córdoba x = +20.0, cz = 0.0):
    // Texto grande integrado directamente sobre la superficie que dice «Plaza Lavalle Norte» (Sección 1)
    const baRightBlock = blocksByCoordKey.get("r1-c3");
    if (baRightBlock) {
        const { texture: plnTexture, aspect: plnAspect } = createStaticLandmarkTexture(
            ["Plaza", "Lavalle", "Norte"],
            {
                color: "#a8b6c8",
                fontWeight: "600",
                canvasW: 512,
                canvasH: 384,
                fontSize: 88,
                lineHeight: 102
            }
        );
        const plnTargetW = baRightBlock.innerBounds.width * 0.86; // ~3.87 dentro de 4.5
        const plnTargetH = Math.min(baRightBlock.innerBounds.depth * 0.84, plnTargetW / plnAspect);
        const plnGeo = new THREE.PlaneGeometry(plnTargetW, plnTargetH);
        const plnMat = new THREE.MeshBasicMaterial({
            map: plnTexture,
            transparent: true,
            opacity: 0.94,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        const plnMesh = new THREE.Mesh(plnGeo, plnMat);
        plnMesh.name = "ba-texto-plaza-lavalle-norte";
        plnMesh.position.set(baRightBlock.center.x, recuadroDepth + 0.03, baRightBlock.center.z);
        plnMesh.rotation.order = "XYZ";
        plnMesh.rotation.set(-Math.PI * 0.5, 0, 0);
        plnMesh.raycast = () => {};
        surfaceGroup.add(plnMesh);
    }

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

        // En Buenos Aires, desplazar los textos horizontales al centro del tramo libre entre Lavalle (x = -10) y Tucumán (x = 0)
        // para que ningún nombre de calle quede situado encima de la banda vertical Tucumán (x = 0)
        const labelX = isH ? -5.0 : xPos;
        const labelZ = zPos;

        const labelCfg = {
            id: `etiqueta-${rec.id}`,
            bandId: rec.id,
            text: rec.name,
            position: { x: labelX, y: 0, z: labelZ },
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
        surveyCount: BUENOS_AIRES_SURVEY_ROW_IDS.length,
        switchButtonText: "Cambiar a Valparaíso",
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

    const linePositions = [];
    const yFrame = 0.003;
    const valpoBlocksById = new Map();

    // Función auxiliar para añadir un bloque/manzana de Barrio Puerto con su marco exterior #4a4a4a
    // y su interior hundido limpio (sin cruces de cebra dentro de las cuadras, Sección 2)
    function addValpoBlock(id, cx, cz, outerW, outerD, innerW, innerD, isHighlight) {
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
        innerMesh.name = `valpo-cuadra-${id}`;
        innerMesh.receiveShadow = true;
        surfaceGroup.add(innerMesh);

        const descriptor = createBlockSpatialDescriptor(
            id,
            innerMesh,
            outerW,
            outerD,
            innerW,
            innerD,
            recuadroDepth,
            { isHighlight }
        );
        valpoBlocksById.set(id, descriptor);
        return descriptor;
    }

    // Disposición exacta de las manzanas según el mapa de referencia de Barrio Puerto:
    // Columna 1 (izquierda de Sotomayor 1: x = -21.2)
    addValpoBlock("col1-top", -21.2, -10.0, 5.4, 6.2, 3.9, 4.5, false);
    addValpoBlock("col1-mid", -21.2,   0.0, 5.4, 6.2, 3.9, 4.5, false);
    addValpoBlock("col1-bot", -21.2,  10.0, 5.4, 6.2, 3.9, 4.5, false);

    // Columna 2 (entre Sotomayor 1 y Sotomayor 2: x = -12.4, con Plaza Sotomayor en el centro como único bloque gris destacado)
    addValpoBlock("col2-top",              -12.4, -10.0, 5.8, 6.2, 4.2, 4.5, false);
    addValpoBlock("plaza-sotomayor",       -12.4,   0.0, 5.8, 6.2, 4.2, 4.5, true); // Plaza Sotomayor
    addValpoBlock("below-plaza-sotomayor", -12.4,  10.0, 5.8, 6.2, 4.2, 4.5, false); // Inmediatamente debajo de Plaza Sotomayor

    // Fila 1 Central-Derecha (gran bloque alargado entre Serrano y Cochrane: x de -4.6 a +14.3, bajo el hito de Ascensor)
    addValpoBlock("ascensor-row1-block", 4.85, -10.0, 18.9, 6.2, 17.2, 4.5, false);

    // Fila 2 y Fila 3 Central (bloques entre Sotomayor 2 y Almte. Goñi: x = -0.5)
    addValpoBlock("center-row2", -0.5,  0.0, 8.8, 6.2, 7.2, 4.5, false);
    addValpoBlock("center-row3", -0.5, 10.0, 8.8, 6.2, 7.2, 4.5, false);

    // Fila 2 y Fila 3 Derecha (bloques entre Almte. Goñi y Clave: x = 12.1)
    addValpoBlock("right-mid-row2", 12.1,  0.0, 5.8, 6.2, 4.2, 4.5, false);
    addValpoBlock("right-mid-row3", 12.1, 10.0, 5.8, 6.2, 4.2, 4.5, false);

    // Columna 5 (derecha de Clave / San Martín / Plaza Echaurren: x = 20.3)
    addValpoBlock("plaza-echaurren", 20.3, -10.0, 3.8, 6.2, 2.5, 4.5, false);
    addValpoBlock("col5-mid",        20.3,   0.0, 3.8, 6.2, 2.5, 4.5, false);
    addValpoBlock("col5-bot",        20.3,  10.0, 3.8, 6.2, 2.5, 4.5, false);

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

    // Textos 3D sobre la superficie de Barrio Puerto (Sección 1):
    // - Se conserva únicamente el texto de «Plaza Sotomayor», ampliado considerablemente sobre su cuadro.
    // - Se eliminan los textos no esenciales de sitios sobre la superficie («Ascensor», «Estación Puerto», «Puerto», «Plaza Echaurren»),
    //   manteniendo intactos los descriptores espaciales de «ascensor» y «plaza-echaurren» para que sus modelos 3D conserven su ubicación exacta.
    const landmarks = [
        {
            id: "plaza-sotomayor",
            lines: ["Plaza", "Sotomayor"],
            x: -12.4,
            z: 0.0,
            y: recuadroDepth + 0.03,
            size: 2.34,
            rotZ: 0,
            color: "#a8b6c8",
            canvasW: 512,
            canvasH: 320,
            fontSize: 80,
            lineHeight: 96,
            showTextMesh: true
        },
        { id: "ascensor", lines: ["Ascensor", "Cordillera"], x: 7.5, z: -17.55, y: -0.08, size: 0.86, rotZ: 0, color: "#8a94a6", showTextMesh: false },
        { id: "estacion-puerto", lines: ["Estación", "Puerto"], x: -16.8, z: 17.65, y: -0.08, size: 0.84, rotZ: 0, color: "#8a94a6", italic: true, showTextMesh: false },
        { id: "puerto", lines: ["Puerto"], x: 2.2, z: 17.55, y: -0.08, size: 0.90, rotZ: 0, color: "#94a3b8", showTextMesh: false },
        { id: "plaza-echaurren", lines: ["Plaza", "Echaurren"], x: 23.25, z: -10.0, y: -0.08, size: 0.85, rotZ: Math.PI * 0.5, color: "#8a94a6", showTextMesh: false }
    ];

    const landmarkMeshes = [];
    const landmarksById = new Map();

    landmarks.forEach((lm) => {
        const defaultAspect = (lm.canvasW || 512) / (lm.canvasH || 160);
        let mesh = null;
        let aspect = defaultAspect;

        if (lm.showTextMesh) {
            const texData = createStaticLandmarkTexture(lm.lines, {
                color: lm.color,
                italic: Boolean(lm.italic),
                canvasW: lm.canvasW || 512,
                canvasH: lm.canvasH || 160,
                fontSize: lm.fontSize || 38,
                lineHeight: lm.lineHeight || 44
            });
            aspect = texData.aspect;
            const localW = Math.min(3.82, lm.size * aspect);
            const localH = lm.size;
            const g = new THREE.PlaneGeometry(localW, localH);
            const m = new THREE.MeshBasicMaterial({
                map: texData.texture,
                transparent: true,
                opacity: 0.94,
                depthWrite: false,
                side: THREE.DoubleSide
            });
            mesh = new THREE.Mesh(g, m);
            mesh.position.set(lm.x, lm.y, lm.z);
            mesh.rotation.order = "XYZ";
            mesh.rotation.set(-Math.PI * 0.5, 0, lm.rotZ || 0);
            mesh.raycast = () => {};
            surfaceGroup.add(mesh);
        }

        const localW = lm.size * aspect;
        const localH = lm.size;

        // Dimensiones reales proyectadas en los ejes X y Z del mundo considerando la rotación rotZ de la referencia
        const isRotated90 = Math.abs(Math.sin(lm.rotZ || 0)) > 0.7;
        const descriptor = {
            ...lm,
            mesh,
            aspect,
            worldWidth: isRotated90 ? localH : localW,
            worldDepth: isRotated90 ? localW : localH
        };
        if (mesh) {
            landmarkMeshes.push({ mesh, config: lm, descriptor });
        }
        if (lm.id) {
            landmarksById.set(lm.id, descriptor);
        }
    });

    // ==========================================================
    // MONUMENTOS 3D WIREFRAME DE VALPARAÍSO (Secciones 1, 2 y 4)
    // ==========================================================
    const valpoMonumentsGroup = new THREE.Group();
    valpoMonumentsGroup.name = "valparaiso-low-poly-monuments";
    surfaceGroup.add(valpoMonumentsGroup);

    // 4.1. Cuadra inmediatamente debajo de Plaza Sotomayor (cx = -12.4, cz = +10.0):
    // Estatua wireframe de una persona con bandera en la mano izquierda y sable en ángulo contrapicado en la mano derecha
    const blockBelowSotomayor = valpoBlocksById.get("below-plaza-sotomayor");
    if (blockBelowSotomayor) {
        const heroStatue = createLowPolyStatue({
            name: "valpo-estatua-bajo-sotomayor"
        });
        mountLowPolyModelInBlock(valpoMonumentsGroup, heroStatue, blockBelowSotomayor, {
            marginRatio: 0.74,
            maxHeight: 3.70,
            rotationY: 0
        });
    }

    // 1.1 y 4.2. Ascensor: posicionado fuera de la superficie principal del mapa utilizando como referencia
    // directa las coordenadas reales de su etiqueta (x = 7.5, z = -17.55), con separación visual hacia afuera (-Z)
    const ascensorLandmark = landmarksById.get("ascensor");
    if (ascensorLandmark) {
        const funicular = createLowPolyFunicular({
            name: "valpo-ascensor-concepcion"
        });
        mountLowPolyModelAtLandmark(valpoMonumentsGroup, funicular, ascensorLandmark, {
            outwardDirX: 0,
            outwardDirZ: -1,
            separation: 0.58,
            targetWidth: 2.50,
            targetDepth: 2.75,
            maxHeight: 2.85,
            surfaceY: ascensorLandmark.y,
            rotationY: 0
        });
    }

    // 1.2 y 4.3. Plaza Echaurren: fuente posicionada fuera de la superficie principal del mapa utilizando como
    // referencia directa las coordenadas reales de la etiqueta «Plaza Echaurren» (x = 23.25, z = -10.0), hacia afuera (+X)
    const plazaEchaurrenLandmark = landmarksById.get("plaza-echaurren");
    if (plazaEchaurrenLandmark) {
        const valpoFountain = createLowPolyFountain({
            name: "valpo-fuente-plaza-echaurren"
        });
        mountLowPolyModelAtLandmark(valpoMonumentsGroup, valpoFountain, plazaEchaurrenLandmark, {
            outwardDirX: 1,
            outwardDirZ: 0,
            separation: 0.58,
            targetWidth: 2.40,
            targetDepth: 2.40,
            maxHeight: 2.65,
            surfaceY: plazaEchaurrenLandmark.y,
            rotationY: 0
        });
    }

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
        surveyCount: VALPARAISO_SURVEY_RESPONSES.length,
        switchButtonText: "Cambiar a Buenos Aires",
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
    // 1. Calles en reparación o mal estado (carretera en perspectiva con líneas exteriores, guiones centrales y grieta quebrada inferior)
    veredas: `<svg viewBox="0 0 24 24" fill="none"><path d="M5.7 2.8L1.8 21.2M18.3 2.8L22.2 21.2" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M7.6 2.3H11.35V4.25C11.35 4.55 11.55 4.75 11.85 4.75H12.15C12.45 4.75 12.65 4.55 12.65 4.25V2.3H16.4L20.1 20.6C20.2 21.05 19.85 21.45 19.35 21.45H12.55L15.05 16.25L12.15 13.55L13.4 11.35L15.1 12.35L16.35 9.65L14.75 10.85L13.3 10.05L10.35 13.15L8.65 11.5L9.15 10.8L5.65 12.05L7.6 2.3ZM11.4 5.95C11.4 5.65 11.6 5.45 11.9 5.45H12.1C12.4 5.45 12.6 5.65 12.6 5.95L12.75 8.65C12.75 8.95 12.55 9.15 12.25 9.15H11.75C11.45 9.15 11.25 8.95 11.25 8.65L11.4 5.95Z"/><path fill="currentColor" d="M5.45 12.85L8.25 12.6L12.25 16.55L8.75 21.45H4.65C4.15 21.45 3.8 21.05 3.9 20.6L5.45 12.85Z"/></svg>`,
    // 2. Cruce peatonal confuso (poste vertical sólido con dos flechas direccionales horizontales opuestas)
    cruces: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="10.45" y="2.0" width="3.1" height="20.0" rx="0.35"/><polygon points="6.2,4.6 18.1,4.6 22.2,7.2 18.1,9.8 6.2,9.8"/><polygon points="17.8,12.2 5.9,12.2 1.8,14.8 5.9,17.4 17.8,17.4"/></svg>`,
    // 3. Contaminación auditiva (altavoz delineado con 3 rayos rectos centrales y 2 rayos quebrados exteriores)
    ruido: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 8.8H4.6A2.6 2.6 0 0 0 2.0 11.4V12.6A2.6 2.6 0 0 0 4.6 15.2H6.6Z"/><polygon points="6.6,8.8 13.2,4.8 13.2,19.2 6.6,15.2"/><polyline points="15.8,6.7 19.8,5.4 18.6,2.8 22.2,1.6"/><line x1="15.8" y1="9.4" x2="22.2" y2="8.2"/><line x1="15.8" y1="12.0" x2="22.2" y2="12.0"/><line x1="15.8" y1="14.6" x2="22.2" y2="15.8"/><polyline points="15.8,17.3 19.8,18.6 18.6,21.2 22.2,22.4"/></svg>`,
    // 4. Falta de iluminación (bombilla delineada con cruz X interior, casquillo con rosca y contacto inferior)
    iluminacion: `<svg viewBox="0 0 24 24" fill="none"><path d="M9.0 16.3C8.8 14.7 7.5 13.6 6.5 12.0A6.5 6.5 0 1 1 17.5 12.0C16.5 13.6 15.2 14.7 15.0 16.3Z" stroke="currentColor" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/><line x1="9.6" y1="7.3" x2="14.4" y2="12.1" stroke="currentColor" stroke-width="2.0" stroke-linecap="round"/><line x1="14.4" y1="7.3" x2="9.6" y2="12.1" stroke="currentColor" stroke-width="2.0" stroke-linecap="round"/><rect x="9.0" y="16.3" width="6.0" height="4.2" rx="1.15" stroke="currentColor" stroke-width="2.0" stroke-linejoin="round"/><line x1="11.3" y1="18.5" x2="14.5" y2="18.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="10.0" cy="18.5" r="0.65" fill="currentColor"/><path d="M10.5 20.6Q12.0 22.3 13.5 20.6Z" fill="currentColor"/></svg>`,
    // 5. Falta de espacios de descanso (pictograma de persona encorvada hacia la derecha con brazo colgando y piernas fatigadas)
    descanso: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="17.0" cy="6.8" r="2.35"/><rect x="11.85" y="7.45" width="2.0" height="6.85" rx="1.0"/><path d="M14.45 9.6C15.05 8.75 15.1 7.35 14.2 6.6C13.3 5.9 11.9 5.95 10.55 6.65C8.55 7.75 7.05 10.05 6.5 12.3C6.3 13.1 6.5 13.85 7.05 14.45L8.75 16.45L9.45 20.6A1.25 1.25 0 0 0 11.9 20.2L11.2 15.3L9.85 13.6C10.25 12.65 10.75 11.8 11.25 11.15V8.45A1.6 1.6 0 0 1 14.45 8.45V9.6Z"/><path d="M6.65 14.75L8.35 16.75L8.4 17.25L7.05 20.75A1.25 1.25 0 0 1 4.7 19.85L6.65 14.75Z"/></svg>`
};

class StreetInfoPanelController {
    constructor(onPanelCloseCallback) {
        this.panelEl = document.getElementById("street-info-panel");
        this.closeBtn = document.getElementById("panel-close-btn");
        this.streetNameEl = document.getElementById("panel-street-name");
        this.activeTabBadgeEl = document.getElementById("panel-active-tab-badge");
        this.activeTabLabelEl = document.getElementById("panel-active-tab-label");
        this.distCountsEl = document.getElementById("panel-distribution-counts");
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

        // Estado independiente de despliegue de comentarios por categoría (Sección 5)
        this.expandedComments = {
            neg: false,
            pos: false,
            mix: false
        };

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
            difficultyStats: { mayorDificultad: 0, menorDificultad: 0, mediaDificultad: null },
            urbanAspects: {},
            comentariosNegativos: [],
            comentariosPositivos: [],
            comentariosMixtos: [],
            otrosAspectos: [],
            emociones: []
        };

        // Reiniciar el despliegue independiente de comentarios al cambiar de calle seleccionada
        if (this.currentBandId !== band.id) {
            this.expandedComments = {
                neg: false,
                pos: false,
                mix: false
            };
        }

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

    /**
     * Sección 2: Barra de distribución de colores del menú de información al seleccionar una banda:
     * - Arriba de cada segmento de la barra: porcentaje que representa ese color respecto al total de la calle.
     * - Debajo de la barra, junto al nombre del color (Fácil, Intermedio, Difícil): número absoluto de respuestas.
     */
    renderChromaticDistribution(record) {
        const greenCount = Math.max(0, Number(record.green) || 0);
        const yellowCount = Math.max(0, Number(record.yellow) || 0);
        const redCount = Math.max(0, Number(record.red) || 0);
        const total = greenCount + yellowCount + redCount;

        const pctG = total > 0 ? (greenCount / total) * 100 : 0;
        const pctY = total > 0 ? (yellowCount / total) * 100 : 0;
        const pctR = total > 0 ? (redCount / total) * 100 : 0;

        if (this.distCountsEl) {
            this.distCountsEl.innerHTML = "";
        }
        this.distBarEl.innerHTML = "";

        const fmtPctAbove = (val) => `${Number(val.toFixed(1)).toString().replace(".", ",")}%`;

        const segments = [
            { key: "green", count: greenCount, pct: pctG, cls: "dist-green", countCls: "count-green" },
            { key: "yellow", count: yellowCount, pct: pctY, cls: "dist-yellow", countCls: "count-yellow" },
            { key: "red", count: redCount, pct: pctR, cls: "dist-red", countCls: "count-red" }
        ];

        segments.forEach((seg) => {
            if (seg.count > 0 && seg.pct > 0) {
                const widthCss = `${seg.pct.toFixed(2)}%`;

                if (this.distCountsEl) {
                    const pctEl = document.createElement("div");
                    pctEl.className = `dist-count-item ${seg.countCls}`;
                    pctEl.style.width = widthCss;
                    pctEl.textContent = fmtPctAbove(seg.pct);
                    this.distCountsEl.appendChild(pctEl);
                }

                const div = document.createElement("div");
                div.className = `dist-segment ${seg.cls}`;
                div.style.width = widthCss;
                this.distBarEl.appendChild(div);
            }
        });

        this.distLegendEl.innerHTML = `
            <span class="legend-item ${greenCount === 0 ? "is-zero" : ""}">
                <span class="legend-dot dot-green"></span>
                Fácil: <strong>${greenCount}</strong>
            </span>
            <span class="legend-item ${yellowCount === 0 ? "is-zero" : ""}">
                <span class="legend-dot dot-yellow"></span>
                Intermedio: <strong>${yellowCount}</strong>
            </span>
            <span class="legend-item ${redCount === 0 ? "is-zero" : ""}">
                <span class="legend-dot dot-red"></span>
                Difícil: <strong>${redCount}</strong>
            </span>
        `;
    }

    /**
     * Construye el gráfico circular SVG grande de Datos de riesgo (Sección 2.1) a partir de las menciones reales
     * de mayor dificultad y menor dificultad.
     */
    buildRiskCircularChartSvg(mayorCount, menorCount) {
        const total = mayorCount + menorCount;
        const r = 34;
        const cx = 50;
        const cy = 50;
        const circumference = 2 * Math.PI * r;

        if (total <= 0) {
            return `
                <svg class="risk-donut-svg" viewBox="0 0 100 100" role="img" aria-label="Sin menciones registradas">
                    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="16"></circle>
                </svg>
            `;
        }

        const mayorRatio = mayorCount / total;
        const menorRatio = menorCount / total;
        const mayorLen = mayorRatio * circumference;
        const menorLen = menorRatio * circumference;

        return `
            <svg class="risk-donut-svg" viewBox="0 0 100 100" role="img" aria-label="Distribución de menciones de mayor y menor dificultad">
                <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="16"></circle>
                ${mayorCount > 0 ? `
                    <circle
                        cx="${cx}"
                        cy="${cy}"
                        r="${r}"
                        fill="none"
                        stroke="#BA09BD"
                        stroke-width="16"
                        stroke-dasharray="${mayorLen.toFixed(2)} ${circumference.toFixed(2)}"
                        stroke-dashoffset="0"
                        transform="rotate(-90 ${cx} ${cy})"
                    ></circle>
                ` : ""}
                ${menorCount > 0 ? `
                    <circle
                        cx="${cx}"
                        cy="${cy}"
                        r="${r}"
                        fill="none"
                        stroke="#40C8ED"
                        stroke-width="16"
                        stroke-dasharray="${menorLen.toFixed(2)} ${circumference.toFixed(2)}"
                        stroke-dashoffset="${(-mayorLen).toFixed(2)}"
                        transform="rotate(-90 ${cx} ${cy})"
                    ></circle>
                ` : ""}
            </svg>
        `;
    }

    /**
     * Secciones 2, 3 y 4:
     * - Sección 2: Composición unificada de «Datos de riesgo» (pregunta + 2 indicadores a la izquierda + gráfico circular a la derecha).
     * - Sección 3: Subcategoría «Según el nivel de dificultad» ordenada 1. Verde -> 2. Amarillo -> 3. Rojo sin porcentajes.
     * - Sección 4: «Observaciones generales» con los nuevos nombres y únicamente la cantidad afirmativa.
     */
    renderQuantitativeStats(details, record) {
        const d = details.difficultyStats || {};
        const u = details.urbanAspects || {};

        const mayorCount = Math.max(0, Number(d.mayorDificultad) || 0);
        const menorCount = Math.max(0, Number(d.menorDificultad) || 0);
        const circularChartHtml = this.buildRiskCircularChartSvg(mayorCount, menorCount);

        // Sección 3: «Según el nivel de dificultad» con los 5 cuadros (Nivel 1 al 5) coloreados en gradiente:
        // 1 (Verde) -> 2 (Verde-Amarillo) -> 3 (Amarillo) -> 4 (Naranja-Rojo) -> 5 (Rojo),
        // manteniendo el número absoluto de menciones y eliminando el porcentaje debajo del número.
        const rawLevels = Array.isArray(d.distribucionNiveles) && d.distribucionNiveles.length === 5
            ? d.distribucionNiveles
            : [1, 2, 3, 4, 5].map((lvl) => ({ nivel: lvl, count: 0 }));

        const levelsHtml = rawLevels
            .map((item) => {
                const lvl = Number(item.nivel) || 1;
                const count = Math.max(0, Number(item.count) || 0);
                const gradCls = `level-grad-${THREE.MathUtils.clamp(lvl, 1, 5)}`;
                return `
                    <div class="diff-level-cell ${gradCls} ${count > 0 ? "has-count" : ""}">
                        <span class="diff-level-num">Nivel ${lvl}</span>
                        <span class="diff-level-val">${count}</span>
                    </div>
                `;
            })
            .join("");

        this.difficultyStatsEl.innerHTML = `
            <div class="risk-perception-card">
                <div class="risk-perception-left">
                    <p class="risk-question">¿Cómo se percibe la dificultad de tránsito de la calle?</p>
                    <div class="risk-indicators-list">
                        <div class="risk-indicator-row">
                            <span class="risk-indicator-label">Difícil para transitar</span>
                            <span class="risk-count-box box-red">${mayorCount}</span>
                        </div>
                        <div class="risk-indicator-row">
                            <span class="risk-indicator-label">Fácil para transitar</span>
                            <span class="risk-count-box box-green">${menorCount}</span>
                        </div>
                    </div>
                </div>
                <div class="risk-perception-chart">
                    ${circularChartHtml}
                </div>
            </div>
            <div class="difficulty-levels-row">
                <div class="difficulty-levels-header">
                    <span>Según el nivel de dificultad</span>
                </div>
                <div class="difficulty-levels-grid">
                    ${levelsHtml}
                </div>
            </div>
        `;

        // Sección 4: «Observaciones generales» con los nuevos nombres, sin porcentajes, sin "Sí:" y sin "No"
        const urbanItems = [
            { icon: PANEL_ICONS.veredas, label: "Calles en reparación o mal estado", data: u.estadoCallesVeredas },
            { icon: PANEL_ICONS.cruces, label: "Cruce peatonal confuso", data: u.crucesOrientacion },
            { icon: PANEL_ICONS.ruido, label: "Contaminación auditiva", data: u.ruido },
            { icon: PANEL_ICONS.iluminacion, label: "Falta de iluminación", data: u.iluminacion },
            { icon: PANEL_ICONS.descanso, label: "Falta de espacios de descanso", data: u.espaciosDescanso }
        ];

        this.urbanStatsEl.innerHTML = urbanItems
            .map((item) => {
                const si = (item.data && typeof item.data.si === "number")
                    ? Math.max(0, item.data.si)
                    : 0;

                return `
                    <div class="stat-row">
                        <span class="stat-icon" aria-hidden="true">${item.icon}</span>
                        <span class="stat-label">${item.label}</span>
                        <span class="obs-count-badge ${si > 0 ? "has-count" : ""}">${si}</span>
                    </div>
                `;
            })
            .join("");
    }

    /**
     * Renderiza una lista de comentarios con límite inicial configurable y botón independiente
     * «Ver más comentarios» / «Ver menos comentarios» (Sección 5).
     */
    renderExpandableCommentCategory(containerEl, list, cardClass, emptyText, stateKey, initialVisibleCount, quoteWrap = true) {
        if (!containerEl) return;
        containerEl.innerHTML = "";

        if (!list || list.length === 0) {
            containerEl.innerHTML = `<div class="comments-empty">${emptyText}</div>`;
            return;
        }

        const isExpanded = Boolean(this.expandedComments[stateKey]);
        const visibleComments = isExpanded ? list : list.slice(0, initialVisibleCount);

        visibleComments.forEach((text) => {
            const article = document.createElement("article");
            article.className = `comment-card ${cardClass}`;
            article.textContent = quoteWrap ? `“${text}”` : text;
            containerEl.appendChild(article);
        });

        if (list.length > initialVisibleCount) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "comments-toggle-btn";
            btn.textContent = isExpanded ? "Ver menos comentarios" : "Ver más comentarios";
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                this.expandedComments[stateKey] = !this.expandedComments[stateKey];
                this.renderExpandableCommentCategory(
                    containerEl,
                    list,
                    cardClass,
                    emptyText,
                    stateKey,
                    initialVisibleCount,
                    quoteWrap
                );
            });
            containerEl.appendChild(btn);
        }
    }

    renderComments(details) {
        const negList = details.comentariosNegativos || [];
        const posList = details.comentariosPositivos || [];
        const mixList = details.comentariosMixtos || [];

        // 5.1. Comentarios negativos y positivos: mostrar inicialmente los primeros 3 comentarios
        this.renderExpandableCommentCategory(
            this.commentsNegEl,
            negList,
            "comment-neg",
            "No hay comentarios negativos específicos registrados para esta calle.",
            "neg",
            3,
            true
        );

        this.renderExpandableCommentCategory(
            this.commentsPosEl,
            posList,
            "comment-pos",
            "No hay comentarios positivos específicos registrados para esta calle.",
            "pos",
            3,
            true
        );

        // 5.2. Opiniones mixtas: no mostrar ningún comentario inicialmente (initialVisibleCount = 0),
        // manteniendo únicamente el botón «Ver más comentarios» hasta que el usuario lo pulse
        if (this.commentsMixWrapEl && this.commentsMixEl) {
            if (mixList.length > 0) {
                this.commentsMixWrapEl.style.display = "flex";
                this.renderExpandableCommentCategory(
                    this.commentsMixEl,
                    mixList,
                    "comment-mix",
                    "No hay opiniones mixtas registradas para esta calle.",
                    "mix",
                    0,
                    false
                );
            } else {
                this.commentsMixWrapEl.style.display = "none";
                this.commentsMixEl.innerHTML = "";
            }
        }
    }

    /**
     * Sección 6: Limpieza de las categorías «Comentarios» y «Emociones»
     * (elimina por completo las etiquetas laterales "Mayor", "Menor", "Cruce", "Ref.", etc.).
     */
    renderSecondaryMetadata(details) {
        const aspects = details.otrosAspectos || [];
        const emotions = details.emociones || [];

        if (aspects.length === 0) {
            this.otherAspectsEl.innerHTML = `<span class="comments-empty">Sin observaciones adicionales registradas</span>`;
        } else {
            this.otherAspectsEl.innerHTML = aspects
                .map((item) => `
                    <span class="meta-tag">
                        <span>${item.texto}</span>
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
// 10.5. CONTROLADOR DEL PANEL INFORMATIVO DINÁMICO DE HOVER (Sección 7)
// ==========================================================

class BandHoverPreviewController {
    constructor() {
        this.el = document.getElementById("band-hover-preview");
        this.activeBand = null;
        this.state = "HIDDEN"; // "HIDDEN" | "VISIBLE" | "HIDING" | "COLLAPSING_SELECT"
        this.typingProgress = 0.0;
        this.typingDuration = 0.24; // Escritura progresiva fluida y rápida (~240ms)

        // Referencia espacial 3D estática del centro y volumen estirado de la banda (no sigue deformaciones, oleaje ni cursor)
        this.staticBandAnchor3D = new THREE.Vector3();
        this.staticArchSamplePoints3D = [];
        this.projVec = new THREE.Vector3();
        this.lockedSlotKey = null;
        this.lastScreenRect = null;

        this.cachedData = null;
        this.domRefs = null;
        this.buildInternalDOM();
    }

    buildInternalDOM() {
        if (!this.el) return;
        this.el.setAttribute("data-tail-side", "left");
        this.el.innerHTML = `
            <span class="hover-preview-tail" id="hover-preview-tail" aria-hidden="true"></span>
            <div class="hover-preview-top">
                <div class="hover-preview-street" id="hover-preview-street"></div>
                <div class="hover-preview-colors">
                    <div class="hover-preview-color-counts" id="hover-preview-color-counts"></div>
                    <div class="hover-preview-color-bar" id="hover-preview-color-bar"></div>
                </div>
            </div>
            <div class="hover-preview-difficulty" id="hover-preview-difficulty">
                <div class="hover-preview-diff-labels">
                    <span class="hover-diff-tag tag-red" id="hover-diff-hard-label"></span>
                    <span class="hover-diff-tag tag-green" id="hover-diff-easy-label"></span>
                </div>
                <div class="hover-preview-diff-bar" id="hover-preview-diff-bar"></div>
            </div>
            <div class="hover-preview-observations" id="hover-preview-observations" aria-label="Observaciones generales de la calle">
                <div class="hover-obs-item" data-obs-key="veredas" title="Calles en reparación o mal estado">
                    <span class="hover-obs-icon" aria-hidden="true">${PANEL_ICONS.veredas}</span>
                    <span class="hover-obs-count" id="hover-obs-veredas">0</span>
                </div>
                <div class="hover-obs-item" data-obs-key="cruces" title="Cruce peatonal confuso">
                    <span class="hover-obs-icon" aria-hidden="true">${PANEL_ICONS.cruces}</span>
                    <span class="hover-obs-count" id="hover-obs-cruces">0</span>
                </div>
                <div class="hover-obs-item" data-obs-key="ruido" title="Contaminación auditiva">
                    <span class="hover-obs-icon" aria-hidden="true">${PANEL_ICONS.ruido}</span>
                    <span class="hover-obs-count" id="hover-obs-ruido">0</span>
                </div>
                <div class="hover-obs-item" data-obs-key="iluminacion" title="Falta de iluminación">
                    <span class="hover-obs-icon" aria-hidden="true">${PANEL_ICONS.iluminacion}</span>
                    <span class="hover-obs-count" id="hover-obs-iluminacion">0</span>
                </div>
                <div class="hover-obs-item" data-obs-key="descanso" title="Falta de espacios de descanso">
                    <span class="hover-obs-icon" aria-hidden="true">${PANEL_ICONS.descanso}</span>
                    <span class="hover-obs-count" id="hover-obs-descanso">0</span>
                </div>
            </div>
        `;

        this.domRefs = {
            tailEl: this.el.querySelector("#hover-preview-tail"),
            streetEl: this.el.querySelector("#hover-preview-street"),
            colorCountsEl: this.el.querySelector("#hover-preview-color-counts"),
            colorBarEl: this.el.querySelector("#hover-preview-color-bar"),
            diffSectionEl: this.el.querySelector("#hover-preview-difficulty"),
            hardLabelEl: this.el.querySelector("#hover-diff-hard-label"),
            easyLabelEl: this.el.querySelector("#hover-diff-easy-label"),
            diffBarEl: this.el.querySelector("#hover-preview-diff-bar"),
            obsSectionEl: this.el.querySelector("#hover-preview-observations"),
            obsItems: {
                veredas: this.el.querySelector('[data-obs-key="veredas"]'),
                cruces: this.el.querySelector('[data-obs-key="cruces"]'),
                ruido: this.el.querySelector('[data-obs-key="ruido"]'),
                iluminacion: this.el.querySelector('[data-obs-key="iluminacion"]'),
                descanso: this.el.querySelector('[data-obs-key="descanso"]')
            },
            obsCounts: {
                veredas: this.el.querySelector("#hover-obs-veredas"),
                cruces: this.el.querySelector("#hover-obs-cruces"),
                ruido: this.el.querySelector("#hover-obs-ruido"),
                iluminacion: this.el.querySelector("#hover-obs-iluminacion"),
                descanso: this.el.querySelector("#hover-obs-descanso")
            }
        };
    }

    /**
     * Precalcula una envolvente 3D completamente estática del tramo central de la banda estirada
     * y sus capas secundarias para posicionar el panel a un costado sin tapar nunca la geometría.
     */
    computeStaticBandSpatialReferences(band) {
        const pos = band.config.position;
        const isHorizontal = band.config.orientation === "horizontal";
        const maxElev = band.config.maxElevation || SCENE_CONFIG.bandDefaults.maxElevation;
        const thickness = band.config.thickness || SCENE_CONFIG.bandDefaults.thickness;
        const halfW = (band.config.width || SCENE_CONFIG.bandDefaults.width) * 0.72;
        const halfSpan = (band.config.length || 20.0) * 0.26;

        // Punto focal estático a media altura del arco estirado hacia el cual apunta la pestaña direccional
        this.staticBandAnchor3D.set(
            pos.x,
            maxElev * 0.54 + thickness * 0.5,
            pos.z
        );

        const topY = maxElev * 1.04 + thickness + 0.85;
        const baseY = 0.08;
        const longOffsets = [-halfSpan, 0, halfSpan];
        const transOffsets = [-halfW, halfW];

        this.staticArchSamplePoints3D = [];
        for (let i = 0; i < longOffsets.length; i++) {
            const u = longOffsets[i];
            const localTopY = i === 1 ? topY : topY * 0.76;
            for (let j = 0; j < transOffsets.length; j++) {
                const v = transOffsets[j];
                const wx = isHorizontal ? pos.x + u : pos.x + v;
                const wz = isHorizontal ? pos.z + v : pos.z + u;
                this.staticArchSamplePoints3D.push(
                    new THREE.Vector3(wx, baseY, wz),
                    new THREE.Vector3(wx, localTopY, wz)
                );
            }
        }
    }

    showOrUpdateForBand(band) {
        if (!this.el || !this.domRefs || !band || !band.isFilterEnabled || band.introCascadeActive) {
            this.hideOnLeave();
            return;
        }

        // Si la banda ya está seleccionada, el panel de hover no debe mostrarse ni interferir con el panel derecho
        if (band.isSelected) {
            if (this.state !== "COLLAPSING_SELECT" && this.state !== "HIDDEN") {
                this.hideOnLeave();
            }
            return;
        }

        if (this.activeBand !== band) {
            this.activeBand = band;
            this.typingProgress = 0.0;
            this.lockedSlotKey = null;

            // Sección 5.1: Fijar las referencias espaciales 3D estáticas de la banda al iniciar el hover
            this.computeStaticBandSpatialReferences(band);
            this.prepareBandData(band);
        }

        if (this.state !== "VISIBLE") {
            this.state = "VISIBLE";
            this.el.classList.remove("is-hiding", "is-collapsing-select");
            this.el.classList.add("is-visible");
            this.el.setAttribute("aria-hidden", "false");
        }
    }

    prepareBandData(band) {
        const record = band.getDataRecord();
        if (!record) return;

        const details = band.dataEngine.getStreetDetails(band.id);
        const d = (details && details.difficultyStats) || {};
        const u = (details && details.urbanAspects) || {};

        const obsCounts = {
            veredas: (u.estadoCallesVeredas && typeof u.estadoCallesVeredas.si === "number")
                ? Math.max(0, u.estadoCallesVeredas.si)
                : 0,
            cruces: (u.crucesOrientacion && typeof u.crucesOrientacion.si === "number")
                ? Math.max(0, u.crucesOrientacion.si)
                : 0,
            ruido: (u.ruido && typeof u.ruido.si === "number")
                ? Math.max(0, u.ruido.si)
                : 0,
            iluminacion: (u.iluminacion && typeof u.iluminacion.si === "number")
                ? Math.max(0, u.iluminacion.si)
                : 0,
            descanso: (u.espaciosDescanso && typeof u.espaciosDescanso.si === "number")
                ? Math.max(0, u.espaciosDescanso.si)
                : 0
        };

        const green = Math.max(0, Number(record.green) || 0);
        const yellow = Math.max(0, Number(record.yellow) || 0);
        const red = Math.max(0, Number(record.red) || 0);
        const totalColors = green + yellow + red;

        const pctG = totalColors > 0 ? (green / totalColors) * 100 : 0;
        const pctY = totalColors > 0 ? (yellow / totalColors) * 100 : 0;
        const pctR = totalColors > 0 ? (red / totalColors) * 100 : 0;

        const mayorCount = Math.max(0, Number(d.mayorDificultad) || 0);
        const menorCount = Math.max(0, Number(d.menorDificultad) || 0);
        const totalDiff = mayorCount + menorCount;

        const pctHard = totalDiff > 0 ? (mayorCount / totalDiff) * 100 : 0;
        const pctEasy = totalDiff > 0 ? (menorCount / totalDiff) * 100 : 0;

        const titleColor = record.visualColor.clone();
        const hsl = { h: 0, s: 0, l: 0 };
        titleColor.getHSL(hsl);
        titleColor.setHSL(hsl.h, Math.max(0.65, hsl.s), Math.max(0.64, hsl.l));
        const titleHex = `#${titleColor.getHexString()}`;

        this.cachedData = {
            name: record.name,
            titleHex,
            green,
            yellow,
            red,
            totalColors,
            pctG,
            pctY,
            pctR,
            mayorCount,
            menorCount,
            totalDiff,
            pctHard,
            pctEasy,
            obsCounts
        };

        this.domRefs.streetEl.style.color = titleHex;

        // Sección 1.2: Mostrar explícitamente la cantidad de respuestas de cada color (verde, amarillo, rojo)
        // alineadas sobre sus respectivos segmentos de la barra de distribución cromática
        this.domRefs.colorCountsEl.innerHTML = "";
        this.domRefs.colorBarEl.innerHTML = "";
        [
            { count: green, pct: pctG, cls: "dist-green", countCls: "count-green" },
            { count: yellow, pct: pctY, cls: "dist-yellow", countCls: "count-yellow" },
            { count: red, pct: pctR, cls: "dist-red", countCls: "count-red" }
        ].forEach((seg) => {
            if (seg.count > 0 && seg.pct > 0) {
                const widthCss = `${seg.pct.toFixed(2)}%`;

                const countEl = document.createElement("div");
                countEl.className = `dist-count-item ${seg.countCls}`;
                countEl.style.width = widthCss;
                countEl.dataset.fullText = String(seg.count);
                countEl.textContent = "";
                this.domRefs.colorCountsEl.appendChild(countEl);

                const segEl = document.createElement("div");
                segEl.className = `dist-segment ${seg.cls}`;
                segEl.dataset.targetWidth = seg.pct.toFixed(2);
                segEl.style.width = "0%";
                this.domRefs.colorBarEl.appendChild(segEl);
            }
        });

        // Construir segmentos reales de la barra de dificultad de tránsito (Difícil en rojo vs Fácil en verde)
        this.domRefs.diffBarEl.innerHTML = "";
        if (mayorCount > 0 && pctHard > 0) {
            const hardSeg = document.createElement("div");
            hardSeg.className = "hover-diff-seg seg-red";
            hardSeg.dataset.targetWidth = pctHard.toFixed(2);
            hardSeg.style.width = "0%";
            this.domRefs.diffBarEl.appendChild(hardSeg);
        }
        if (menorCount > 0 && pctEasy > 0) {
            const easySeg = document.createElement("div");
            easySeg.className = "hover-diff-seg seg-green";
            easySeg.dataset.targetWidth = pctEasy.toFixed(2);
            easySeg.style.width = "0%";
            this.domRefs.diffBarEl.appendChild(easySeg);
        }

        this.applyTypingFrame(0.0);
    }

    applyTypingFrame(progress) {
        if (!this.cachedData || !this.domRefs) return;
        const d = this.cachedData;
        const p = THREE.MathUtils.clamp(progress, 0, 1);

        // A. Escritura progresiva rápida del nombre de la calle
        const nameChars = Math.max(1, Math.ceil(d.name.length * THREE.MathUtils.clamp(p / 0.78, 0, 1)));
        const typedName = d.name.slice(0, nameChars);
        if (p < 0.98) {
            this.domRefs.streetEl.innerHTML = `${typedName}<span class="hover-typing-cursor"></span>`;
        } else {
            this.domRefs.streetEl.textContent = d.name;
        }

        // B. Cantidades de respuestas de cada color (verde, amarillo, rojo) sobre sus respectivos segmentos
        const countRevealP = THREE.MathUtils.clamp((p - 0.08) / 0.72, 0, 1);
        const countNodes = this.domRefs.colorCountsEl.children;
        for (let i = 0; i < countNodes.length; i++) {
            const fullStr = countNodes[i].dataset.fullText || "";
            const chars = Math.ceil(fullStr.length * countRevealP);
            countNodes[i].textContent = fullStr.slice(0, chars);
        }

        const barEase = 1 - Math.pow(1 - p, 2.4);
        const colorSegs = this.domRefs.colorBarEl.children;
        for (let i = 0; i < colorSegs.length; i++) {
            const targetW = parseFloat(colorSegs[i].dataset.targetWidth || "0");
            colorSegs[i].style.width = `${(targetW * barEase).toFixed(2)}%`;
        }

        // C. Barra horizontal de dificultad de tránsito (Difícil de transitar en rojo vs Fácil de transitar en verde)
        const hardFull = `Difícil de transitar: ${d.mayorCount}`;
        const easyFull = `Fácil de transitar: ${d.menorCount}`;
        const labelP = THREE.MathUtils.clamp((p - 0.16) / 0.84, 0, 1);

        this.domRefs.hardLabelEl.textContent = d.mayorCount > 0 || d.totalDiff === 0
            ? hardFull.slice(0, Math.ceil(hardFull.length * labelP))
            : "";
        this.domRefs.easyLabelEl.textContent = d.menorCount > 0 || d.totalDiff === 0
            ? easyFull.slice(0, Math.ceil(easyFull.length * labelP))
            : "";

        const diffSegs = this.domRefs.diffBarEl.children;
        for (let i = 0; i < diffSegs.length; i++) {
            const targetW = parseFloat(diffSegs[i].dataset.targetWidth || "0");
            diffSegs[i].style.width = `${(targetW * barEase).toFixed(2)}%`;
        }

        // D. Cinco indicadores de observaciones generales (exclusivamente ícono vectorial + número real de menciones)
        if (d.obsCounts && this.domRefs.obsCounts && this.domRefs.obsItems) {
            const obsRevealP = THREE.MathUtils.clamp((p - 0.14) / 0.78, 0, 1);
            const obsKeys = ["veredas", "cruces", "ruido", "iluminacion", "descanso"];
            for (let i = 0; i < obsKeys.length; i++) {
                const k = obsKeys[i];
                const val = d.obsCounts[k] || 0;
                const countEl = this.domRefs.obsCounts[k];
                const itemEl = this.domRefs.obsItems[k];
                if (countEl) {
                    const strVal = String(val);
                    const chars = Math.max(1, Math.ceil(strVal.length * obsRevealP));
                    countEl.textContent = obsRevealP > 0.02 ? strVal.slice(0, chars) : "";
                }
                if (itemEl) {
                    itemEl.classList.toggle("has-mentions", val > 0);
                    itemEl.classList.toggle("is-zero", val === 0);
                }
            }
        }
    }

    /**
     * Sección 7.3: Animación rápida de contracción sobre sí mismo cuando la banda en hover
     * pasa a estado seleccionado mediante un clic.
     */
    collapseOnSelect() {
        if (!this.el) return;
        this.activeBand = null;
        this.lastScreenRect = null;
        this.state = "COLLAPSING_SELECT";
        this.el.classList.remove("is-visible", "is-hiding");
        this.el.classList.add("is-collapsing-select");
        this.el.setAttribute("aria-hidden", "true");
    }

    hideOnLeave() {
        if (!this.el || this.state === "HIDDEN" || this.state === "COLLAPSING_SELECT") {
            this.activeBand = null;
            this.lastScreenRect = null;
            return;
        }
        this.activeBand = null;
        this.lastScreenRect = null;
        this.state = "HIDING";
        this.el.classList.remove("is-visible", "is-collapsing-select");
        this.el.classList.add("is-hiding");
        this.el.setAttribute("aria-hidden", "true");
    }

    update(dt, camera) {
        if (!this.el || this.state !== "VISIBLE" || !this.activeBand) return;

        if (this.typingProgress < 1.0) {
            this.typingProgress = Math.min(1.0, this.typingProgress + dt / Math.max(0.08, this.typingDuration));
            this.applyTypingFrame(this.typingProgress);
        }

        if (!camera) return;

        // Sección 5.1: Proyectar únicamente la referencia espacial 3D estática del centro y volumen estirado de la banda.
        // No depende de band.currentElevation, band.currentLateral, oleaje ni posición del cursor,
        // por lo que permanece 100% inmóvil mientras la banda se eleva o anima, y jamás tapa la banda ni sus capas secundarias.
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        this.projVec.copy(this.staticBandAnchor3D).project(camera);
        const anchorX = (this.projVec.x * 0.5 + 0.5) * vw;
        const anchorY = (-this.projVec.y * 0.5 + 0.5) * vh;

        let archMinX = anchorX - 36;
        let archMaxX = anchorX + 36;
        let archMinY = anchorY - 46;
        let archMaxY = anchorY + 46;

        if (this.staticArchSamplePoints3D && this.staticArchSamplePoints3D.length > 0) {
            archMinX = Infinity;
            archMaxX = -Infinity;
            archMinY = Infinity;
            archMaxY = -Infinity;

            for (let i = 0; i < this.staticArchSamplePoints3D.length; i++) {
                this.projVec.copy(this.staticArchSamplePoints3D[i]).project(camera);
                const sx = (this.projVec.x * 0.5 + 0.5) * vw;
                const sy = (-this.projVec.y * 0.5 + 0.5) * vh;
                if (sx < archMinX) archMinX = sx;
                if (sx > archMaxX) archMaxX = sx;
                if (sy < archMinY) archMinY = sy;
                if (sy > archMaxY) archMaxY = sy;
            }
        }

        const cardW = 304;
        const cardH = 166;
        const gap = 24;
        const minSideShift = 72;

        const candidates = [
            {
                key: "right",
                x: Math.max(archMaxX + gap, anchorX + minSideShift),
                y: anchorY - cardH * 0.52,
                tailSide: "left"
            },
            {
                key: "left",
                x: Math.min(archMinX - cardW - gap, anchorX - cardW - minSideShift),
                y: anchorY - cardH * 0.52,
                tailSide: "right"
            },
            {
                key: "top-right",
                x: anchorX + 32,
                y: archMinY - cardH - gap,
                tailSide: "bottom"
            },
            {
                key: "top-left",
                x: anchorX - cardW - 32,
                y: archMinY - cardH - gap,
                tailSide: "bottom"
            },
            {
                key: "bottom-right",
                x: anchorX + 32,
                y: archMaxY + gap,
                tailSide: "top"
            },
            {
                key: "bottom-left",
                x: anchorX - cardW - 32,
                y: archMaxY + gap,
                tailSide: "top"
            }
        ];

        const minScreenX = 18;
        const maxScreenX = Math.max(18, vw - cardW - 18);
        const minScreenY = 74;
        const maxScreenY = Math.max(74, vh - cardH - 18);

        const rectOverlapArea = (ax0, ay0, ax1, ay1, bx0, by0, bx1, by1) => {
            const ox = Math.max(0, Math.min(ax1, bx1) - Math.max(ax0, bx0));
            const oy = Math.max(0, Math.min(ay1, by1) - Math.max(ay0, by0));
            return ox * oy;
        };

        const evaluateCandidate = (c) => {
            const cx = THREE.MathUtils.clamp(c.x, minScreenX, maxScreenX);
            const cy = THREE.MathUtils.clamp(c.y, minScreenY, maxScreenY);
            const clampPenalty = Math.hypot(cx - c.x, cy - c.y);

            // Área de solapamiento con el volumen proyectado de la banda estirada y sus capas secundarias
            const archOverlap = rectOverlapArea(
                cx,
                cy,
                cx + cardW,
                cy + cardH,
                archMinX - 10,
                archMinY - 10,
                archMaxX + 10,
                archMaxY + 10
            );

            // Área de solapamiento con el HUD superior izquierdo (identidad geográfica, botón guía y filtros)
            const hudOverlap = rectOverlapArea(
                cx,
                cy,
                cx + cardW,
                cy + cardH,
                0,
                0,
                326,
                412
            );

            const centerCardX = cx + cardW * 0.5;
            const centerCardY = cy + cardH * 0.5;
            const distToAnchor = Math.hypot(centerCardX - anchorX, centerCardY - anchorY);

            const score =
                archOverlap * 120.0 +
                hudOverlap * 45.0 +
                clampPenalty * 14.0 +
                distToAnchor;

            return {
                key: c.key,
                tailSide: c.tailSide,
                cx,
                cy,
                archOverlap,
                score
            };
        };

        const evaluated = candidates.map(evaluateCandidate);
        let chosen = null;

        if (this.lockedSlotKey) {
            const lockedEval = evaluated.find((e) => e.key === this.lockedSlotKey);
            if (lockedEval && lockedEval.archOverlap < 320) {
                chosen = lockedEval;
            }
        }

        if (!chosen) {
            evaluated.sort((a, b) => a.score - b.score);
            chosen = evaluated[0];
            this.lockedSlotKey = chosen.key;
        }

        const targetX = chosen.cx;
        const targetY = chosen.cy;

        // Sección 5.2: Orientar la pestaña direccional tipo burbuja de diálogo apuntando hacia la banda
        this.el.setAttribute("data-tail-side", chosen.tailSide);
        if (chosen.tailSide === "left" || chosen.tailSide === "right") {
            const tailY = THREE.MathUtils.clamp(anchorY - targetY, 22, cardH - 22);
            this.el.style.setProperty("--tail-y", `${tailY.toFixed(1)}px`);
        } else {
            const tailX = THREE.MathUtils.clamp(anchorX - targetX, 28, cardW - 28);
            this.el.style.setProperty("--tail-x", `${tailX.toFixed(1)}px`);
        }

        this.el.style.setProperty("--hx", `${targetX.toFixed(1)}px`);
        this.el.style.setProperty("--hy", `${targetY.toFixed(1)}px`);

        this.lastScreenRect = {
            left: targetX,
            top: targetY,
            right: targetX + cardW,
            bottom: targetY + cardH
        };
    }
}

// ==========================================================
// 10B. GLOBOS FLOTANTES CON EMOCIONES Y FRASES CLAVE EN HOVER
// ==========================================================

class BandHoverBubblesController {
    constructor(hoverPreview = null) {
        this.layerEl = document.getElementById("band-hover-bubbles-layer");
        this.hoverPreview = hoverPreview || null;

        this.MAX_ACTIVE_BUBBLES = 5;
        this.SPAWN_INTERVAL = 0.7;
        this.ENTRY_DURATION = 0.5;
        this.EXIT_DURATION = 0.5;

        this.activeBand = null;
        this.selectedBand = null;
        this.sessionId = 0;
        this.nextBubbleId = 1;

        this.pool = [];
        this.remainingBag = [];
        this.lastSpawnedText = null;
        this.lastSide = null;

        this.spawnTimer = 0;
        this.pendingInitialSpawn = false;
        this.bubbles = [];

        this.projVec = new THREE.Vector3();
        this.tempWorldVec = new THREE.Vector3();
    }

    buildPhrasePoolForBand(band) {
        if (!band || !band.dataEngine || typeof band.dataEngine.getStreetDetails !== "function") {
            return [];
        }

        const details = band.dataEngine.getStreetDetails(band.id);
        if (!details) return [];

        const seen = new Set();
        const result = [];

        const collectFromList = (list) => {
            if (!Array.isArray(list)) return;
            for (let i = 0; i < list.length; i++) {
                const entry = list[i];
                let rawText = null;
                if (typeof entry === "string") {
                    rawText = entry;
                } else if (entry && typeof entry.texto === "string") {
                    rawText = entry.texto;
                }
                if (!rawText) continue;

                const trimmed = rawText.trim();
                if (!trimmed) continue;

                const key = trimmed.toLocaleLowerCase("es");
                if (seen.has(key)) continue;

                seen.add(key);
                result.push(trimmed);
            }
        };

        collectFromList(details.emociones);
        collectFromList(details.otrosAspectos);

        return result;
    }

    refillShuffledBag() {
        const copy = this.pool.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        this.remainingBag = copy;
    }

    drawNextPhrase() {
        if (this.pool.length === 0) return null;

        const currentlyVisibleTexts = new Set();
        for (let i = 0; i < this.bubbles.length; i++) {
            const b = this.bubbles[i];
            if (b.band === this.activeBand && b.state !== "EXITING") {
                currentlyVisibleTexts.add(b.text);
            }
        }

        if (this.pool.length <= this.MAX_ACTIVE_BUBBLES && currentlyVisibleTexts.size >= this.pool.length) {
            return null;
        }

        const totalAttempts = this.pool.length * 2 + 4;
        for (let attempt = 0; attempt < totalAttempts; attempt++) {
            if (this.remainingBag.length === 0) {
                this.refillShuffledBag();
            }

            let chosenIdx = -1;
            for (let i = 0; i < this.remainingBag.length; i++) {
                const candidate = this.remainingBag[i];
                const isAlreadyVisible = currentlyVisibleTexts.has(candidate);
                const isImmediateRepeat = this.pool.length > 1 && candidate === this.lastSpawnedText;
                if (!isAlreadyVisible && !isImmediateRepeat) {
                    chosenIdx = i;
                    break;
                }
            }

            if (chosenIdx === -1) {
                for (let i = 0; i < this.remainingBag.length; i++) {
                    if (!currentlyVisibleTexts.has(this.remainingBag[i])) {
                        chosenIdx = i;
                        break;
                    }
                }
            }

            if (chosenIdx !== -1) {
                return this.remainingBag.splice(chosenIdx, 1)[0];
            }

            // Si la bolsa actual solo contenía textos ya visibles, reponer una bolsa nueva
            this.refillShuffledBag();
        }

        return null;
    }

    computeBandSpatialRef(band) {
        const pos = band.config.position;
        const isHorizontal = band.config.orientation === "horizontal";
        const maxElev = band.config.maxElevation || SCENE_CONFIG.bandDefaults.maxElevation;
        const thickness = band.config.thickness || SCENE_CONFIG.bandDefaults.thickness;
        const halfW = (band.config.width || SCENE_CONFIG.bandDefaults.width) * 0.72;
        const halfSpan = (band.config.length || 20.0) * 0.26;

        const anchorLocal = new THREE.Vector3(
            pos.x,
            maxElev * 0.56 + thickness * 0.5,
            pos.z
        );

        const topY = maxElev * 1.05 + thickness + 0.85;
        const baseY = 0.08;
        const longOffsets = [-halfSpan, 0, halfSpan];
        const transOffsets = [-halfW, halfW];
        const samplePoints = [];

        for (let i = 0; i < longOffsets.length; i++) {
            const u = longOffsets[i];
            const localTopY = i === 1 ? topY : topY * 0.76;
            for (let j = 0; j < transOffsets.length; j++) {
                const v = transOffsets[j];
                const wx = isHorizontal ? pos.x + u : pos.x + v;
                const wz = isHorizontal ? pos.z + v : pos.z + u;
                samplePoints.push(
                    new THREE.Vector3(wx, baseY, wz),
                    new THREE.Vector3(wx, localTopY, wz)
                );
            }
        }

        return {
            parentObj: band.mesh ? band.mesh.parent : null,
            anchorLocal,
            samplePoints
        };
    }

    projectSpatialRef(spatialRef, camera) {
        if (!spatialRef || !camera) return { valid: false };

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const parentMatrix = spatialRef.parentObj ? spatialRef.parentObj.matrixWorld : null;

        this.tempWorldVec.copy(spatialRef.anchorLocal);
        if (parentMatrix) {
            this.tempWorldVec.applyMatrix4(parentMatrix);
        }
        this.projVec.copy(this.tempWorldVec).project(camera);

        if (this.projVec.z < -1.0 || this.projVec.z > 1.0) {
            return { valid: false };
        }

        const anchorX = (this.projVec.x * 0.5 + 0.5) * vw;
        const anchorY = (-this.projVec.y * 0.5 + 0.5) * vh;

        let archMinX = anchorX - 36;
        let archMaxX = anchorX + 36;
        let archMinY = anchorY - 46;
        let archMaxY = anchorY + 46;

        if (spatialRef.samplePoints && spatialRef.samplePoints.length > 0) {
            archMinX = Infinity;
            archMaxX = -Infinity;
            archMinY = Infinity;
            archMaxY = -Infinity;

            for (let i = 0; i < spatialRef.samplePoints.length; i++) {
                this.tempWorldVec.copy(spatialRef.samplePoints[i]);
                if (parentMatrix) {
                    this.tempWorldVec.applyMatrix4(parentMatrix);
                }
                this.projVec.copy(this.tempWorldVec).project(camera);
                const sx = (this.projVec.x * 0.5 + 0.5) * vw;
                const sy = (-this.projVec.y * 0.5 + 0.5) * vh;
                if (sx < archMinX) archMinX = sx;
                if (sx > archMaxX) archMaxX = sx;
                if (sy < archMinY) archMinY = sy;
                if (sy > archMaxY) archMaxY = sy;
            }
        }

        return {
            valid: true,
            anchorX,
            anchorY,
            archMinX,
            archMaxX,
            archMinY,
            archMaxY
        };
    }

    getProtectedUIRects() {
        const rects = [];
        const pad = 12;

        const addDomRect = (selector, onlyIfClass = null) => {
            const el = document.querySelector(selector);
            if (!el) return;
            if (onlyIfClass && !el.classList.contains(onlyIfClass)) return;
            const r = el.getBoundingClientRect();
            if (r.width <= 1 || r.height <= 1) return;
            rects.push({
                left: r.left - pad,
                top: r.top - pad,
                right: r.right + pad,
                bottom: r.bottom + pad
            });
        };

        addDomRect(".top-left-hud");
        addDomRect(".top-center-ModelSwitch");
        addDomRect(".screen-status-indicator");
        addDomRect(".bottom-left-more-info");
        addDomRect("#street-info-panel", "is-open");
        addDomRect("#how-it-works-window", "is-open");

        if (this.hoverPreview && this.hoverPreview.state === "VISIBLE") {
            if (this.hoverPreview.lastScreenRect) {
                const r = this.hoverPreview.lastScreenRect;
                rects.push({
                    left: r.left - pad,
                    top: r.top - pad,
                    right: r.right + pad,
                    bottom: r.bottom + pad
                });
            } else {
                addDomRect("#band-hover-preview", "is-visible");
            }
        }

        return rects;
    }

    rectOverlapArea(ax0, ay0, ax1, ay1, bx0, by0, bx1, by1) {
        const ox = Math.max(0, Math.min(ax1, bx1) - Math.max(ax0, bx0));
        const oy = Math.max(0, Math.min(ay1, by1) - Math.max(ay0, by0));
        return ox * oy;
    }

    computeSlotRawPos(slotIndex, proj, w, h, jitterX = 0, jitterY = 0) {
        const archW = Math.max(48, proj.archMaxX - proj.archMinX);
        const archH = Math.max(64, proj.archMaxY - proj.archMinY);
        const archMidY = (proj.archMinY + proj.archMaxY) * 0.5;
        const archMidX = (proj.archMinX + proj.archMaxX) * 0.5;

        const rightBase = proj.archMaxX + 20;
        const leftBase = proj.archMinX - w - 20;

        // 10 posiciones laterales escalonadas (5 derecha, 5 izquierda) + 2 alternativas superior/inferior laterales
        const slots = [
            { side: "right", x: rightBase + 10, y: archMidY - h * 0.55 },
            { side: "left", x: leftBase - 10, y: archMidY - h * 0.55 },
            { side: "right", x: rightBase + 34, y: proj.archMinY - h * 0.15 },
            { side: "left", x: leftBase - 34, y: proj.archMinY + archH * 0.14 - h * 0.4 },
            { side: "right", x: rightBase + 26, y: proj.archMaxY - archH * 0.16 - h * 0.5 },
            { side: "left", x: leftBase - 24, y: proj.archMaxY - h * 0.65 },
            { side: "right", x: rightBase + Math.min(90, archW * 0.25) + 46, y: archMidY - h * 1.15 },
            { side: "left", x: leftBase - Math.min(90, archW * 0.25) - 46, y: archMidY + h * 0.25 },
            { side: "right", x: rightBase + 62, y: archMidY + h * 0.68 },
            { side: "left", x: leftBase - 58, y: proj.archMinY - h * 0.35 },
            { side: "right", x: archMidX + 28, y: proj.archMinY - h - 22 },
            { side: "left", x: archMidX - w - 28, y: proj.archMaxY + 22 }
        ];

        const safeIdx = ((slotIndex % slots.length) + slots.length) % slots.length;
        const def = slots[safeIdx];
        return {
            slotIndex: safeIdx,
            side: def.side,
            x: def.x + jitterX,
            y: def.y + jitterY
        };
    }

    scoreSlotPosition(rawPos, w, h, proj, uiRects, excludeBubbleId = -1) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const margin = 16;
        const minX = margin;
        const maxX = Math.max(margin, vw - w - margin);
        const minY = margin;
        const maxY = Math.max(margin, vh - h - margin);

        const cx = THREE.MathUtils.clamp(rawPos.x, minX, maxX);
        const cy = THREE.MathUtils.clamp(rawPos.y, minY, maxY);
        const clampDist = Math.hypot(cx - rawPos.x, cy - rawPos.y);

        let uiOverlap = 0;
        for (let i = 0; i < uiRects.length; i++) {
            const r = uiRects[i];
            uiOverlap += this.rectOverlapArea(cx, cy, cx + w, cy + h, r.left, r.top, r.right, r.bottom);
        }

        const archOverlap = this.rectOverlapArea(
            cx,
            cy,
            cx + w,
            cy + h,
            proj.archMinX - 14,
            proj.archMinY - 14,
            proj.archMaxX + 14,
            proj.archMaxY + 14
        );

        let bubbleOverlap = 0;
        let sameSlotPenalty = 0;
        let verticalCrowdingPenalty = 0;
        for (let i = 0; i < this.bubbles.length; i++) {
            const other = this.bubbles[i];
            if (other.id === excludeBubbleId || !other.hasPosition) continue;
            const ox = other.curX;
            const oy = other.curY;
            bubbleOverlap += this.rectOverlapArea(
                cx,
                cy,
                cx + w,
                cy + h,
                ox - 12,
                oy - 12,
                ox + other.width + 12,
                oy + other.height + 12
            );
            if (other.slotIndex === rawPos.slotIndex) {
                sameSlotPenalty += 180;
            }
            const dy = Math.abs((cy + h * 0.5) - (oy + other.height * 0.5));
            if (dy < 26) {
                verticalCrowdingPenalty += (26 - dy) * 2.2;
            }
        }

        const centerDist = Math.hypot((cx + w * 0.5) - proj.anchorX, (cy + h * 0.5) - proj.anchorY);
        const sideBalanceBonus = this.lastSide && rawPos.side !== this.lastSide ? -28 : 0;

        const score =
            uiOverlap * 240.0 +
            archOverlap * 190.0 +
            bubbleOverlap * 170.0 +
            clampDist * 45.0 +
            sameSlotPenalty +
            verticalCrowdingPenalty +
            centerDist * 0.35 +
            sideBalanceBonus;

        return {
            slotIndex: rawPos.slotIndex,
            side: rawPos.side,
            cx,
            cy,
            uiOverlap,
            archOverlap,
            bubbleOverlap,
            score
        };
    }

    pickBestSlot(proj, w, h, uiRects, jitterX, jitterY, excludeBubbleId = -1) {
        let best = null;
        const totalSlots = 12;

        for (let i = 0; i < totalSlots; i++) {
            const rawPos = this.computeSlotRawPos(i, proj, w, h, jitterX, jitterY);
            const evalRes = this.scoreSlotPosition(rawPos, w, h, proj, uiRects, excludeBubbleId);
            if (!best || evalRes.score < best.score) {
                best = evalRes;
            }
        }

        return best;
    }

    createBubbleDOM(phrase) {
        const wrapperEl = document.createElement("div");
        wrapperEl.className = "band-hover-bubble";
        wrapperEl.setAttribute("role", "presentation");

        const cardEl = document.createElement("div");
        cardEl.className = "band-hover-bubble-card";

        const svgNS = "http://www.w3.org/2000/svg";
        const trailSvg = document.createElementNS(svgNS, "svg");
        trailSvg.setAttribute("class", "hover-bubble-trail-svg");
        trailSvg.setAttribute("aria-hidden", "true");

        const glowRect = document.createElementNS(svgNS, "rect");
        glowRect.setAttribute("class", "hover-bubble-trail-glow");
        glowRect.setAttribute("pathLength", "100");

        const strokeRect = document.createElementNS(svgNS, "rect");
        strokeRect.setAttribute("class", "hover-bubble-trail-stroke");
        strokeRect.setAttribute("pathLength", "100");

        trailSvg.appendChild(glowRect);
        trailSvg.appendChild(strokeRect);

        const textEl = document.createElement("span");
        textEl.className = "hover-bubble-text";
        textEl.textContent = phrase;

        cardEl.appendChild(trailSvg);
        cardEl.appendChild(textEl);
        wrapperEl.appendChild(cardEl);

        this.layerEl.appendChild(wrapperEl);

        // Medir el tamaño real adaptado al texto para ajustar el SVG de la estela al perímetro exacto
        const w = Math.max(48, Math.ceil(cardEl.offsetWidth));
        const h = Math.max(26, Math.ceil(cardEl.offsetHeight));
        const radius = window.innerWidth <= 820 ? 11 : 12;

        trailSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        trailSvg.setAttribute("width", String(w));
        trailSvg.setAttribute("height", String(h));

        const rectW = Math.max(2, w - 2);
        const rectH = Math.max(2, h - 2);
        const setupRect = (rEl) => {
            rEl.setAttribute("x", "1");
            rEl.setAttribute("y", "1");
            rEl.setAttribute("width", String(rectW));
            rEl.setAttribute("height", String(rectH));
            rEl.setAttribute("rx", String(radius));
            rEl.setAttribute("ry", String(radius));
        };
        setupRect(glowRect);
        setupRect(strokeRect);

        const trailDur = (3.8 + Math.random() * 1.1).toFixed(2);
        const trailDelay = (-Math.random() * 4.2).toFixed(2);
        cardEl.style.setProperty("--trail-dur", `${trailDur}s`);
        cardEl.style.setProperty("--trail-delay", `${trailDelay}s`);

        return { wrapperEl, cardEl, width: w, height: h };
    }

    spawnBubble(camera) {
        if (!this.layerEl || !this.activeBand || !camera) return false;
        if (this.bubbles.length >= this.MAX_ACTIVE_BUBBLES) return false;

        const phrase = this.drawNextPhrase();
        if (!phrase) return false;

        const spatialRef = this.computeBandSpatialRef(this.activeBand);
        const proj = this.projectSpatialRef(spatialRef, camera);
        if (!proj.valid) return false;

        const { wrapperEl, cardEl, width, height } = this.createBubbleDOM(phrase);
        const jitterX = (Math.random() - 0.5) * 16;
        const jitterY = (Math.random() - 0.5) * 14;
        const uiRects = this.getProtectedUIRects();
        const chosen = this.pickBestSlot(proj, width, height, uiRects, jitterX, jitterY, -1);

        if (!chosen) {
            wrapperEl.remove();
            return false;
        }

        wrapperEl.style.setProperty("--bx", `${chosen.cx.toFixed(1)}px`);
        wrapperEl.style.setProperty("--by", `${chosen.cy.toFixed(1)}px`);

        const bubble = {
            id: this.nextBubbleId++,
            sessionId: this.sessionId,
            band: this.activeBand,
            text: phrase,
            el: wrapperEl,
            cardEl,
            width,
            height,
            state: "ENTERING",
            age: 0,
            exitElapsed: 0,
            spatialRef,
            slotIndex: chosen.slotIndex,
            side: chosen.side,
            jitterX,
            jitterY,
            curX: chosen.cx,
            curY: chosen.cy,
            hasPosition: true
        };

        this.bubbles.push(bubble);
        this.lastSide = chosen.side;
        this.lastSpawnedText = phrase;
        return true;
    }

    startBubbleExit(bubble) {
        if (!bubble || bubble.state === "EXITING") return;
        bubble.state = "EXITING";
        bubble.exitElapsed = 0;
        if (bubble.el) {
            bubble.el.classList.add("is-exiting");
        }
    }

    retireOldestActiveBubbleForBand(band) {
        for (let i = 0; i < this.bubbles.length; i++) {
            const b = this.bubbles[i];
            if (b.band === band && b.state !== "EXITING") {
                this.startBubbleExit(b);
                return true;
            }
        }
        return false;
    }

    dismissAll() {
        this.activeBand = null;
        this.selectedBand = null;
        this.pool = [];
        this.remainingBag = [];
        this.lastSpawnedText = null;
        this.lastSide = null;
        this.spawnTimer = 0;
        this.pendingInitialSpawn = false;
        this.sessionId += 1;

        for (let i = 0; i < this.bubbles.length; i++) {
            this.startBubbleExit(this.bubbles[i]);
        }
    }

    setSelectedBand(band) {
        if (!band || !band.isFilterEnabled || band.introCascadeActive) {
            this.clearSelectedBand();
            return;
        }

        this.selectedBand = band;

        // Mantener intactos los globos y la secuencia si la banda seleccionada ya estaba en hover
        if (this.activeBand === band) {
            return;
        }

        for (let i = 0; i < this.bubbles.length; i++) {
            this.startBubbleExit(this.bubbles[i]);
        }

        this.sessionId += 1;
        this.activeBand = band;
        this.pool = this.buildPhrasePoolForBand(band);
        this.remainingBag = [];
        this.lastSpawnedText = null;
        this.lastSide = null;
        this.spawnTimer = 0;
        this.pendingInitialSpawn = this.pool.length > 0;
    }

    clearSelectedBand() {
        this.selectedBand = null;
        this.dismissAll();
    }

    clearHover() {
        if (this.selectedBand) {
            return;
        }
        this.dismissAll();
    }

    showOrUpdateForBand(band) {
        if (this.selectedBand) {
            return;
        }

        if (!band || !band.isFilterEnabled || band.introCascadeActive) {
            if (this.activeBand) {
                this.dismissAll();
            }
            return;
        }

        if (this.activeBand === band) {
            return;
        }

        // Cambio rápido entre bandas: retirar simultáneamente los globos anteriores e iniciar nueva sesión aislada
        for (let i = 0; i < this.bubbles.length; i++) {
            this.startBubbleExit(this.bubbles[i]);
        }

        this.sessionId += 1;
        this.activeBand = band;
        this.pool = this.buildPhrasePoolForBand(band);
        this.remainingBag = [];
        this.lastSpawnedText = null;
        this.lastSide = null;
        this.spawnTimer = 0;
        this.pendingInitialSpawn = this.pool.length > 0;
    }

    update(dt, camera) {
        const safeDt = Math.min(Math.max(dt || 0.016, 0), 0.05);

        // 1. Avanzar ciclo de vida de globos y limpiar nodos que terminaron su salida de 0,5 s
        for (let i = this.bubbles.length - 1; i >= 0; i--) {
            const b = this.bubbles[i];
            b.age += safeDt;

            if (b.state === "ENTERING" && b.age >= this.ENTRY_DURATION) {
                b.state = "VISIBLE";
            }

            if (b.state === "EXITING") {
                b.exitElapsed += safeDt;
                if (b.exitElapsed >= this.EXIT_DURATION) {
                    if (b.el && b.el.parentNode) {
                        b.el.parentNode.removeChild(b.el);
                    }
                    this.bubbles.splice(i, 1);
                }
            }
        }

        // 2. Verificar que la banda activa siga habilitada
        if (this.activeBand && (!this.activeBand.isFilterEnabled || this.activeBand.introCascadeActive)) {
            this.dismissAll();
        }

        // 3. Aparición progresiva (primero inmediato, luego cada 0,7 s) respetando el tope estricto de 5 activos (incluidos los salientes)
        if (this.activeBand && this.pool.length > 0 && camera) {
            if (this.pendingInitialSpawn) {
                if (this.bubbles.length < this.MAX_ACTIVE_BUBBLES) {
                    if (this.spawnBubble(camera)) {
                        this.pendingInitialSpawn = false;
                        this.spawnTimer = 0;
                    }
                }
            } else {
                let activeCurrentCount = 0;
                let exitingCount = 0;
                for (let i = 0; i < this.bubbles.length; i++) {
                    const b = this.bubbles[i];
                    if (b.state === "EXITING") {
                        exitingCount += 1;
                    } else if (b.band === this.activeBand) {
                        activeCurrentCount += 1;
                    }
                }

                const hasMoreToShow =
                    this.pool.length > this.MAX_ACTIVE_BUBBLES ||
                    activeCurrentCount < this.pool.length;

                if (hasMoreToShow) {
                    this.spawnTimer += safeDt;

                    // Si ya hay 5 activos y viene un relevo en 0,5 s, iniciar la salida del más antiguo antes de superar el límite
                    if (
                        this.bubbles.length >= this.MAX_ACTIVE_BUBBLES &&
                        exitingCount === 0 &&
                        this.spawnTimer >= (this.SPAWN_INTERVAL - this.EXIT_DURATION)
                    ) {
                        this.retireOldestActiveBubbleForBand(this.activeBand);
                    }

                    if (this.spawnTimer >= this.SPAWN_INTERVAL) {
                        if (this.bubbles.length < this.MAX_ACTIVE_BUBBLES) {
                            if (this.spawnBubble(camera)) {
                                this.spawnTimer = 0;
                            }
                        } else {
                            this.spawnTimer = this.SPAWN_INTERVAL;
                            if (exitingCount === 0) {
                                this.retireOldestActiveBubbleForBand(this.activeBand);
                            }
                        }
                    }
                }
            }
        }

        // 4. Actualizar posiciones con movimiento de cámara protegiendo todos los elementos de interfaz
        if (this.bubbles.length > 0 && camera) {
            const uiRects = this.getProtectedUIRects();
            const lerpAlpha = 1 - Math.exp(-14 * safeDt);

            for (let i = 0; i < this.bubbles.length; i++) {
                const b = this.bubbles[i];
                const proj = this.projectSpatialRef(b.spatialRef, camera);
                if (!proj.valid) continue;

                const rawPos = this.computeSlotRawPos(b.slotIndex, proj, b.width, b.height, b.jitterX, b.jitterY);
                let evalPos = this.scoreSlotPosition(rawPos, b.width, b.height, proj, uiRects, b.id);

                // Reacomodar suavemente solo si el giro de cámara coloca el globo sobre la banda o sobre la interfaz
                if (evalPos.uiOverlap > 120 || evalPos.archOverlap > 180) {
                    const altPos = this.pickBestSlot(proj, b.width, b.height, uiRects, b.jitterX, b.jitterY, b.id);
                    if (altPos && altPos.score + 220 < evalPos.score) {
                        b.slotIndex = altPos.slotIndex;
                        b.side = altPos.side;
                        evalPos = altPos;
                    }
                }

                if (!b.hasPosition) {
                    b.curX = evalPos.cx;
                    b.curY = evalPos.cy;
                    b.hasPosition = true;
                } else {
                    b.curX += (evalPos.cx - b.curX) * lerpAlpha;
                    b.curY += (evalPos.cy - b.curY) * lerpAlpha;
                }

                b.el.style.setProperty("--bx", `${b.curX.toFixed(1)}px`);
                b.el.style.setProperty("--by", `${b.curY.toFixed(1)}px`);
            }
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

        // Panel informativo dinámico de vista previa al hacer hover sobre una banda (Sección 7)
        this.hoverPreview = new BandHoverPreviewController();
        // Globos flotantes efímeros con emociones y frases clave al hacer hover sobre una banda
        this.hoverBubbles = new BandHoverBubblesController(this.hoverPreview);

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

        // Contraer rápidamente sobre sí mismo el panel informativo de hover al seleccionar la banda (Sección 7.3)
        if (this.hoverPreview) {
            this.hoverPreview.collapseOnSelect();
        }
        if (this.hoverBubbles) {
            this.hoverBubbles.setSelectedBand(band);
        }

        // Centrar la cúspide del arco en el centro geométrico de la banda seleccionada,
        // alineada con la etiqueta elevada y centrada (Sección 3)
        band.targetNormU = 0.5;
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

        if (hadSelectedBand && this.hoverBubbles) {
            this.hoverBubbles.clearSelectedBand();
        }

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
        if (this.hoverPreview) {
            this.hoverPreview.hideOnLeave();
        }
        if (this.hoverBubbles) {
            this.hoverBubbles.clearHover();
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
        try {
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
                    if (!this.selectedBand) {
                        if (this.hoverPreview) {
                            this.hoverPreview.showOrUpdateForBand(band, trackPoint);
                            this.hoverPreview.update(dt, this.camera);
                        }
                        if (this.hoverBubbles) {
                            this.hoverBubbles.showOrUpdateForBand(band);
                        }
                    } else if (this.hoverPreview && this.hoverPreview.state === "VISIBLE") {
                        this.hoverPreview.hideOnLeave();
                    }
                    this.domElement.classList.add("is-hovering-band");
                    return;
                }

                // Tolerancia temporal de salida (Sección 1.4) para evitar fluctuaciones mínimas del raycasting
                const graceLimit = SCENE_CONFIG.bandDefaults.hoverExitGraceDuration || 0.11;
                this.hoverExitGraceElapsed += dt;
                if (this.hoverExitGraceElapsed < graceLimit) {
                    if (!this.selectedBand && this.hoverPreview) {
                        this.hoverPreview.update(dt, this.camera);
                    }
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
            if (!this.selectedBand) {
                if (this.hoverPreview) {
                    this.hoverPreview.showOrUpdateForBand(this.hoveredBand, bestPoint);
                    this.hoverPreview.update(dt, this.camera);
                }
                if (this.hoverBubbles) {
                    this.hoverBubbles.showOrUpdateForBand(this.hoveredBand);
                }
            } else if (this.hoverPreview && this.hoverPreview.state === "VISIBLE") {
                this.hoverPreview.hideOnLeave();
            }
            this.domElement.classList.add("is-hovering-band");
        } finally {
            if (this.hoverBubbles) {
                this.hoverBubbles.update(dt, this.camera);
            }
        }
    }
}

// ==========================================================
// 12. CONTROLADOR DE FILTROS CROMÁTICOS Y ORIENTACIÓN (Multimodelo)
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

        this.activeOrientations = {
            horizontal: true,
            vertical: true
        };

        this.checkboxes = {
            green: document.getElementById("filter-green"),
            yellow: document.getElementById("filter-yellow"),
            red: document.getElementById("filter-red")
        };

        this.orientationCheckboxes = {
            horizontal: document.getElementById("filter-orientation-horizontal"),
            vertical: document.getElementById("filter-orientation-vertical")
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

        Object.keys(this.orientationCheckboxes).forEach((orientKey) => {
            const input = this.orientationCheckboxes[orientKey];
            if (!input) return;

            input.addEventListener("change", () => {
                this.activeOrientations[orientKey] = input.checked;
                this.applyFiltersToAllModels();
            });
        });
    }

    applyFiltersToAllModels() {
        this.models.forEach((model) => {
            model.bands.forEach((band) => {
                const record = band.getDataRecord();
                if (!record) return;

                const isColorEnabled = record.dominantKeys.some((k) => this.activeCategories[k]);
                const bandOrientation = (band.config && band.config.orientation) || record.type;
                const isOrientationEnabled =
                    bandOrientation === "horizontal"
                        ? Boolean(this.activeOrientations.horizontal)
                        : (bandOrientation === "vertical"
                            ? Boolean(this.activeOrientations.vertical)
                            : true);

                const isEnabled = isColorEnabled && isOrientationEnabled;
                band.setFilterEnabled(isEnabled);
            });
        });

        if (this.interactionManager) {
            this.interactionManager.onFilterCategoryChanged();
        }
    }
}

// ==========================================================
// 12.5. CONTROLADOR DE LA VENTANA EXPLICATIVA «¿CÓMO FUNCIONA?» (Secciones 1 y 2)
// ==========================================================

class HowItWorksWindowController {
    constructor() {
        this.btnEl = document.getElementById("how-it-works-btn");
        this.windowEl = document.getElementById("how-it-works-window");
        this.closeBtnEl = document.getElementById("how-it-works-close-btn");
        this.obsListEl = document.getElementById("how-it-works-obs-list");
        this.isOpen = false;
        this.outsidePointerDownPos = null;

        this.populateObservationIcons();
        this.bindEvents();
    }

    populateObservationIcons() {
        if (!this.obsListEl) return;

        // Reutiliza directamente los 5 íconos vectoriales de PANEL_ICONS en el orden exacto solicitado (Sección 2.3)
        const categories = [
            { icon: PANEL_ICONS.veredas, label: "Calles en reparación o mal estado." },
            { icon: PANEL_ICONS.cruces, label: "Cruce peatonal confuso." },
            { icon: PANEL_ICONS.ruido, label: "Contaminación auditiva." },
            { icon: PANEL_ICONS.iluminacion, label: "Falta de iluminación." },
            { icon: PANEL_ICONS.descanso, label: "Falta de espacios de descanso." }
        ];

        this.obsListEl.innerHTML = categories
            .map(
                (item) => `
                    <li class="how-obs-list-item">
                        <span class="how-obs-list-icon" aria-hidden="true">${item.icon}</span>
                        <span class="how-obs-list-label">${item.label}</span>
                    </li>
                `
            )
            .join("");
    }

    bindEvents() {
        if (this.btnEl) {
            this.btnEl.addEventListener("click", (e) => {
                e.stopPropagation();
                this.toggle();
            });
        }

        if (this.closeBtnEl) {
            this.closeBtnEl.addEventListener("click", (e) => {
                e.stopPropagation();
                this.close();
            });
        }

        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && this.isOpen) {
                this.close();
            }
        });

        // Permitir cerrar la ventana al hacer clic fuera de ella sin interferir con el arrastre de cámara
        window.addEventListener("pointerdown", (e) => {
            if (!this.isOpen) return;
            if (this.windowEl && this.windowEl.contains(e.target)) return;
            if (this.btnEl && this.btnEl.contains(e.target)) return;
            this.outsidePointerDownPos = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener("pointerup", (e) => {
            if (!this.isOpen || !this.outsidePointerDownPos) return;
            const dist = Math.hypot(
                e.clientX - this.outsidePointerDownPos.x,
                e.clientY - this.outsidePointerDownPos.y
            );
            this.outsidePointerDownPos = null;
            if (dist < 7) {
                this.close();
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        if (this.isOpen || !this.windowEl) return;
        this.isOpen = true;
        this.windowEl.classList.add("is-open");
        this.windowEl.setAttribute("aria-hidden", "false");
        if (this.btnEl) {
            this.btnEl.classList.add("is-active");
            this.btnEl.setAttribute("aria-expanded", "true");
        }
    }

    close() {
        if (!this.isOpen || !this.windowEl) return;
        this.isOpen = false;
        this.windowEl.classList.remove("is-open");
        this.windowEl.setAttribute("aria-hidden", "true");
        if (this.btnEl) {
            this.btnEl.classList.remove("is-active");
            this.btnEl.setAttribute("aria-expanded", "false");
        }
    }
}

// ==========================================================
// 12.6. CONTROLADOR DEL INDICADOR DE ESTADO EN LA ESQUINA INFERIOR IZQUIERDA (Secciones 3 y 4)
// ==========================================================

/**
 * Diccionario extensible de mensajes por estado real de la aplicación (Sección 4).
 * En la pantalla de visualización normal («NORMAL_VIEW») muestra el mensaje activo;
 * en los demás estados permanece en null para ejecutar la animación de salida hacia el borde inferior izquierdo,
 * dejando la estructura preparada para futuros mensajes sin reconstruir el componente.
 */
const SCREEN_STATUS_MESSAGES = {
    INTRO: null,
    NORMAL_VIEW: {
        primary: "SELECCIONA UNA BANDA",
        secondary: "PARA REVELAR SUS DATOS"
    },
    BAND_SELECTED: null,
    MODEL_TRANSITION: null
};

class ScreenStatusIndicatorController {
    constructor(messagesConfig = SCREEN_STATUS_MESSAGES) {
        this.el = document.getElementById("screen-status-indicator");
        this.primaryEl = document.getElementById("screen-status-primary");
        this.secondaryEl = document.getElementById("screen-status-secondary");
        this.messages = messagesConfig;

        this.currentAppState = "INTRO";
        this.pendingAppState = "INTRO";

        // Fase interna de animación: "HIDDEN" | "TYPING" | "VISIBLE" | "EXITING"
        this.animPhase = "HIDDEN";
        this.phaseElapsed = 0.0;
        this.typingDuration = 0.44;
        this.exitDuration = 0.52;

        this.activeMessage = null;

        if (this.el) {
            this.el.classList.add("is-hidden");
            this.el.setAttribute("aria-hidden", "true");
        }
    }

    setAppState(nextStateKey) {
        if (nextStateKey === this.pendingAppState) return;
        this.pendingAppState = nextStateKey;

        const nextMsg = this.messages[nextStateKey] || null;

        if (this.animPhase === "VISIBLE" || this.animPhase === "TYPING") {
            // Al cambiar de estado/pantalla, salir desplazándose hacia el borde superior derecho (Sección 1)
            this.startExitAnimation();
        } else if (this.animPhase === "HIDDEN") {
            this.currentAppState = nextStateKey;
            if (nextMsg) {
                this.startTypingAnimation(nextMsg);
            }
        }
    }

    startTypingAnimation(msgObj) {
        if (!this.el || !this.primaryEl || !this.secondaryEl || !msgObj) return;
        this.activeMessage = msgObj;
        this.animPhase = "TYPING";
        this.phaseElapsed = 0.0;

        this.el.classList.remove("is-hidden", "is-exiting-top-right", "is-exiting-bottom-left");
        this.el.setAttribute("aria-hidden", "false");
        this.renderTypingProgress(0.0);
    }

    startExitAnimation() {
        if (!this.el || !this.primaryEl || !this.secondaryEl) return;

        // Completar texto sin cursor antes de iniciar el desplazamiento espacial hacia el borde superior derecho
        if (this.activeMessage) {
            this.primaryEl.textContent = this.activeMessage.primary || "";
            this.secondaryEl.textContent = this.activeMessage.secondary || "";
        }

        this.animPhase = "EXITING";
        this.phaseElapsed = 0.0;
        this.el.classList.add("is-exiting-top-right");
        this.el.setAttribute("aria-hidden", "true");
    }

    renderTypingProgress(progress01) {
        if (!this.activeMessage || !this.primaryEl || !this.secondaryEl) return;

        const primaryFull = this.activeMessage.primary || "";
        const secondaryFull = this.activeMessage.secondary || "";

        // Escritura progresiva rápida con ligero desfase temporal entre el texto principal y el secundario
        const pPrimary = THREE.MathUtils.clamp(progress01 / 0.64, 0, 1);
        const pSecondary = THREE.MathUtils.clamp((progress01 - 0.24) / 0.76, 0, 1);

        const primaryChars = Math.ceil(primaryFull.length * pPrimary);
        const secondaryChars = Math.ceil(secondaryFull.length * pSecondary);

        const primarySlice = primaryFull.slice(0, primaryChars);
        const secondarySlice = secondaryFull.slice(0, secondaryChars);

        if (pPrimary < 1.0) {
            this.primaryEl.innerHTML = `${primarySlice}<span class="status-typing-cursor" aria-hidden="true"></span>`;
            this.secondaryEl.textContent = "";
        } else {
            this.primaryEl.textContent = primaryFull;
            if (pSecondary < 1.0) {
                this.secondaryEl.innerHTML = `${secondarySlice}<span class="status-typing-cursor" aria-hidden="true"></span>`;
            } else {
                this.secondaryEl.textContent = secondaryFull;
            }
        }
    }

    update(dt) {
        if (!this.el) return;

        if (this.animPhase === "TYPING") {
            this.phaseElapsed += dt;
            const p = Math.min(1.0, this.phaseElapsed / Math.max(0.1, this.typingDuration));
            this.renderTypingProgress(p);
            if (p >= 1.0) {
                this.animPhase = "VISIBLE";
            }
            return;
        }

        if (this.animPhase === "EXITING") {
            this.phaseElapsed += dt;
            if (this.phaseElapsed >= this.exitDuration) {
                this.el.classList.remove("is-exiting-top-right", "is-exiting-bottom-left");
                this.el.classList.add("is-hidden");
                if (this.primaryEl) this.primaryEl.textContent = "";
                if (this.secondaryEl) this.secondaryEl.textContent = "";
                this.activeMessage = null;
                this.animPhase = "HIDDEN";

                // Una vez completada la salida espacial, verificar si el nuevo estado actual tiene mensaje asignado
                this.currentAppState = this.pendingAppState;
                const nextMsg = this.messages[this.currentAppState] || null;
                if (nextMsg) {
                    this.startTypingAnimation(nextMsg);
                }
            }
        }
    }
}

/**
 * Sección 2: Desplaza ligeramente el encuadre visual del modelo 3D hacia la derecha en espacio de pantalla
 * mediante camera.setViewOffset para aumentar la separación respecto del menú de filtros sin alterar
 * las coordenadas espaciales originales (0,0,0), la escala, la geometría, el raycasting ni la rotación orbital.
 */
function applyCameraScreenCompositionOffset(camera) {
    if (!camera) return;
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    camera.aspect = vw / vh;

    if (vw > 820) {
        const shiftRightPx = Math.round(THREE.MathUtils.clamp(vw * 0.032, 28, 58));
        camera.setViewOffset(vw, vh, -shiftRightPx, 0, vw, vh);
    } else {
        camera.clearViewOffset();
        camera.updateProjectionMatrix();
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

    /**
     * Sección 3.1: Verifica dinámicamente si el punto (clientX, clientY) se encuentra dentro del área
     * interactiva de rotación de cámara:
     * - Comienza en el borde derecho de la pantalla (window.innerWidth).
     * - Se extiende verticalmente por toda la altura de la pantalla (0 .. window.innerHeight).
     * - Su límite izquierdo queda exactamente a 5 píxeles del borde derecho real del menú de filtros (.chromatic-filters).
     */
    isPointInCameraRotationZone(clientX, clientY) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        if (clientY < 0 || clientY > vh || clientX > vw) return false;

        const filterMenuEl = document.querySelector(".chromatic-filters");
        if (!filterMenuEl) {
            return clientX >= 0;
        }

        const filterRect = filterMenuEl.getBoundingClientRect();
        const leftBoundary = filterRect.right + 5;

        // Si en pantallas muy estrechas el menú ocupa casi todo el ancho superior, permitir también debajo del menú
        if (leftBoundary >= vw - 40) {
            return clientX >= leftBoundary || clientY >= filterRect.bottom + 5;
        }

        return clientX >= leftBoundary && clientX <= vw;
    }

    bindEvents() {
        this.domElement.addEventListener("pointerdown", (e) => {
            if (e.button !== 0 || this.transitionState !== "NONE") return;
            if (!this.isPointInCameraRotationZone(e.clientX, e.clientY)) return;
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

    // Configura la pose inicial elevada de la cámara durante la pantalla introductoria (Sección 3.2)
    setIntroWaitingPose() {
        this.isPointerDown = false;
        this.isDragging = false;
        this.domElement.classList.remove("is-dragging");

        this.isFocusedOnBand = false;
        this.focusedBand = null;
        this.orbitPivot.set(0, 0, 0);
        this.targetOrbitPivot.set(0, 0, 0);

        this.transitionState = "INTRO_WAITING";
        this.transitionElapsed = 0;

        const introTargetRadius = this.cfg.introEndRadius || this.cfg.initialRadius;
        this.azimuthAngle = this.cfg.initialAzimuthAngle - 0.56;
        this.polarAngle = 0.62;
        this.radius = introTargetRadius * 1.15;
        this.lookTargetOffset.set(0, 128.0, 0);

        this.targetAzimuthAngle = this.azimuthAngle;
        this.targetPolarAngle = this.polarAngle;
        this.targetRadius = this.radius;

        this.updateCameraTransform();
    }

    // Inicia el descenso cinematográfico de la cámara desde la pantalla introductoria hacia el modelo de Valparaíso (Sección 3.2)
    startIntroDescent(onComplete) {
        this.isPointerDown = false;
        this.isDragging = false;
        this.domElement.classList.remove("is-dragging");

        this.isFocusedOnBand = false;
        this.focusedBand = null;
        this.orbitPivot.set(0, 0, 0);
        this.targetOrbitPivot.set(0, 0, 0);

        this.transitionState = "INTRO_DESCENDING";
        this.transitionElapsed = 0;

        this.startTransAzimuth = this.azimuthAngle;
        this.startTransPolar = this.polarAngle;
        this.startTransRadius = this.radius;
        this.onTransitionCompleteCallback = onComplete;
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
        // 0. Espera y descenso cinematográfico inicial desde la pantalla introductoria hacia Valparaíso (Sección 3.2)
        if (this.transitionState === "INTRO_WAITING") {
            this.updateCameraTransform();
            return;
        }

        if (this.transitionState === "INTRO_DESCENDING") {
            this.transitionElapsed += dt;
            const durIntro = this.cfg.introDescentDuration || 1.38;
            const t = Math.min(1.0, this.transitionElapsed / durIntro);
            const easeOut = 1 - Math.pow(1 - t, 3.0);

            const introTargetRadius = this.cfg.introEndRadius || this.cfg.initialRadius;
            this.azimuthAngle = THREE.MathUtils.lerp(this.startTransAzimuth, this.cfg.initialAzimuthAngle, easeOut);
            this.polarAngle = THREE.MathUtils.lerp(this.startTransPolar, this.cfg.initialPolarAngle, easeOut);
            this.radius = THREE.MathUtils.lerp(this.startTransRadius, introTargetRadius, easeOut);
            this.orbitPivot.set(0, 0, 0);
            this.lookTargetOffset.set(0, (1.0 - easeOut) * 128.0, 0);

            this.targetAzimuthAngle = this.azimuthAngle;
            this.targetPolarAngle = this.polarAngle;
            this.targetRadius = this.radius;

            this.updateCameraTransform();

            if (t >= 1.0) {
                this.orbitPivot.set(0, 0, 0);
                this.targetOrbitPivot.set(0, 0, 0);
                this.lookTargetOffset.set(0, 0, 0);
                this.transitionState = "NONE";
                this.autoRotateBlend = 0.18;
                this.updateCameraTransform();

                if (typeof this.onTransitionCompleteCallback === "function") {
                    const cb = this.onTransitionCompleteCallback;
                    this.onTransitionCompleteCallback = null;
                    cb();
                }
            }
            return;
        }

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
    activeModelKey: "valparaiso",
    models: {},
    backgroundSystem: null,
    infoPanel: null,
    filterController: null,
    interactionManager: null,
    cameraController: null,
    introController: null,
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
// 14.5. CONTROLADOR DE PANTALLA INTRODUCTORIA Y CASCADA DOMINÓ (Secciones 1, 2 y 4)
// ==========================================================

class IntroScreenController {
    constructor(onEnterCallback) {
        this.screenEl = document.getElementById("intro-screen");
        this.titleEl = document.getElementById("intro-title");
        this.subtitleEl = document.getElementById("intro-subtitle");
        this.enterBtnEl = document.getElementById("intro-enter-btn");
        this.onEnterCallback = onEnterCallback;

        this.titleFullText = "BANDAS PERCEPTIVAS";
        this.subtitleFullText = "¿QUÉ ELEMENTOS HACEN A LOS ADULTOS MAYORES CAMBIAR LA PERCEPCIÓN DE SU ENTORNO?";

        this.elapsed = 0.0;
        this.titleStartDelay = 0.10;
        this.titleTypeDuration = 0.56;
        this.subtitleStartDelay = 0.72;
        this.subtitleTypeDuration = 1.08;

        this.isTypingDone = false;
        this.isButtonRevealed = false;
        this.hasEntered = false;

        // Estado de la animación cromática progresiva en hover: verdes -> amarillos -> rojos -> blanco
        this.isButtonHovered = false;
        this.hoverChromaticT = 0.0;
        this.hoverOverlayOpacity = 0.0;
        this.hoverDriftTime = 0.0;
        this.hoverDuration = 1.60;

        this._c1 = new THREE.Color();
        this._c2 = new THREE.Color();
        this._c3 = new THREE.Color();
        this._baseMix = new THREE.Color();
        this._textCol = new THREE.Color();
        this._borderCol = new THREE.Color();
        this._glowCol = new THREE.Color();

        this._whiteCol = new THREE.Color("#ffffff");
        this._darkInkCol = new THREE.Color("#1e222a");
        this._idleBorderCol = new THREE.Color("#d0d7e2");
        this._phaseStops = {
            g1: new THREE.Color("#059669"),
            g2: new THREE.Color("#22c55e"),
            g3: new THREE.Color("#2ee56d"),
            gBase: new THREE.Color("#15803d"),
            y1: new THREE.Color("#eab308"),
            y2: new THREE.Color("#f0bf2d"),
            y3: new THREE.Color("#fde047"),
            yBase: new THREE.Color("#ca8a04"),
            r1: new THREE.Color("#dc2626"),
            r2: new THREE.Color("#e84331"),
            r3: new THREE.Color("#f87171"),
            rBase: new THREE.Color("#b91c1c")
        };

        if (this.enterBtnEl) {
            this.enterBtnEl.classList.add("is-pre-typing");
            this.enterBtnEl.disabled = true;
            this.enterBtnEl.setAttribute("aria-hidden", "true");
            this.enterBtnEl.tabIndex = -1;
        }

        this.bindEvents();
        this.renderTypingState(0.0);
    }

    bindEvents() {
        if (!this.enterBtnEl) return;
        this.enterBtnEl.addEventListener("click", () => {
            this.triggerEnterTransition();
        });

        const setHovered = (active) => {
            if (!this.isButtonRevealed || this.hasEntered) return;
            this.isButtonHovered = active;
        };

        this.enterBtnEl.addEventListener("pointerenter", () => setHovered(true));
        this.enterBtnEl.addEventListener("pointerleave", () => setHovered(false));
        this.enterBtnEl.addEventListener("focus", () => setHovered(true));
        this.enterBtnEl.addEventListener("blur", () => setHovered(false));
    }

    revealEnterButton() {
        if (this.isButtonRevealed || !this.enterBtnEl) return;
        this.isButtonRevealed = true;
        this.enterBtnEl.classList.remove("is-pre-typing");
        this.enterBtnEl.disabled = false;
        this.enterBtnEl.removeAttribute("aria-hidden");
        this.enterBtnEl.tabIndex = 0;
    }

    evaluateChromaticPhaseColor(phaseT, greenCol, yellowCol, redCol, outColor) {
        const p = THREE.MathUtils.clamp(phaseT, 0, 1);
        if (p < 0.26) {
            outColor.copy(greenCol);
        } else if (p < 0.54) {
            const k = THREE.MathUtils.smoothstep(p, 0.26, 0.54);
            outColor.copy(greenCol).lerp(yellowCol, k);
        } else if (p < 0.78) {
            const k = THREE.MathUtils.smoothstep(p, 0.54, 0.78);
            outColor.copy(yellowCol).lerp(redCol, k);
        } else {
            const k = THREE.MathUtils.smoothstep(p, 0.78, 1.0);
            outColor.copy(redCol).lerp(this._whiteCol, k);
        }
        return outColor;
    }

    updateButtonHoverAnimation(dt) {
        if (!this.enterBtnEl) return;

        if (this.isButtonHovered) {
            const inBlend = 1 - Math.exp(-8.5 * dt);
            this.hoverOverlayOpacity = THREE.MathUtils.lerp(this.hoverOverlayOpacity, 1.0, inBlend);
            this.hoverChromaticT = Math.min(1.0, this.hoverChromaticT + dt / Math.max(0.2, this.hoverDuration));
            this.hoverDriftTime += dt;
        } else {
            const outBlend = 1 - Math.exp(-6.5 * dt);
            this.hoverOverlayOpacity = THREE.MathUtils.lerp(this.hoverOverlayOpacity, 0.0, outBlend);
            if (this.hoverOverlayOpacity < 0.004) {
                this.hoverOverlayOpacity = 0.0;
                this.hoverChromaticT = 0.0;
            }
        }

        const t = this.hoverChromaticT;
        const ps = this._phaseStops;

        // Tres focos desfasados sutilmente para mezclar verdes -> amarillos -> rojos -> blanco de forma orgánica
        const t1 = THREE.MathUtils.clamp(t * 1.06, 0, 1);
        const t2 = THREE.MathUtils.clamp((t - 0.04) / 0.96, 0, 1);
        const t3 = THREE.MathUtils.clamp((t - 0.08) / 0.92, 0, 1);

        this.evaluateChromaticPhaseColor(t1, ps.g1, ps.y1, ps.r1, this._c1);
        this.evaluateChromaticPhaseColor(t2, ps.g2, ps.y2, ps.r2, this._c2);
        this.evaluateChromaticPhaseColor(t3, ps.g3, ps.y3, ps.r3, this._c3);
        this.evaluateChromaticPhaseColor(t, ps.gBase, ps.yBase, ps.rBase, this._baseMix);

        // Convergencia de texto y borde: blanco nítido sobre verdes/amarillos/rojos, texto oscuro sobre blanco final
        const whitePhase = THREE.MathUtils.smoothstep(t, 0.78, 0.98) * this.hoverOverlayOpacity;
        this._textCol.copy(this._whiteCol).lerp(this._darkInkCol, whitePhase);
        this._borderCol.copy(this._idleBorderCol).lerp(this._c2, this.hoverOverlayOpacity);
        this._glowCol.copy(this._c2);

        const drift = this.hoverDriftTime;
        const p1x = 24 + Math.sin(drift * 2.1) * 9;
        const p1y = 50 + Math.cos(drift * 1.7) * 14;
        const p2x = 54 + Math.cos(drift * 1.8) * 10;
        const p2y = 46 + Math.sin(drift * 2.3) * 14;
        const p3x = 80 + Math.sin(drift * 1.6 + 1.2) * 8;
        const p3y = 54 + Math.cos(drift * 2.0 + 0.8) * 14;

        const st = this.enterBtnEl.style;
        st.setProperty("--btn-overlay-opacity", this.hoverOverlayOpacity.toFixed(3));
        st.setProperty("--btn-c1", `#${this._c1.getHexString()}`);
        st.setProperty("--btn-c2", `#${this._c2.getHexString()}`);
        st.setProperty("--btn-c3", `#${this._c3.getHexString()}`);
        st.setProperty("--btn-base-mix", `#${this._baseMix.getHexString()}`);
        st.setProperty("--btn-p1x", `${p1x.toFixed(1)}%`);
        st.setProperty("--btn-p1y", `${p1y.toFixed(1)}%`);
        st.setProperty("--btn-p2x", `${p2x.toFixed(1)}%`);
        st.setProperty("--btn-p2y", `${p2y.toFixed(1)}%`);
        st.setProperty("--btn-p3x", `${p3x.toFixed(1)}%`);
        st.setProperty("--btn-p3y", `${p3y.toFixed(1)}%`);
        st.setProperty("--btn-text-color", `#${this._textCol.getHexString()}`);
        st.setProperty(
            "--btn-border-color",
            `rgba(${Math.round(this._borderCol.r * 255)}, ${Math.round(this._borderCol.g * 255)}, ${Math.round(this._borderCol.b * 255)}, ${(0.78 + 0.22 * this.hoverOverlayOpacity).toFixed(3)})`
        );
        st.setProperty(
            "--btn-glow-color",
            this.hoverOverlayOpacity > 0.02
                ? `rgba(${Math.round(this._glowCol.r * 255)}, ${Math.round(this._glowCol.g * 255)}, ${Math.round(this._glowCol.b * 255)}, ${(0.38 * this.hoverOverlayOpacity).toFixed(3)})`
                : "rgba(0, 0, 0, 0.45)"
        );
        st.setProperty(
            "--btn-text-shadow",
            `0 1px 6px rgba(0, 0, 0, ${(0.55 * (1 - whitePhase)).toFixed(3)})`
        );
    }

    renderTypingState(elapsed) {
        if (!this.titleEl || !this.subtitleEl) return;

        // 1.1. Escritura progresiva rápida del título «Bandas perceptivas»
        const titleP = THREE.MathUtils.clamp(
            (elapsed - this.titleStartDelay) / Math.max(0.05, this.titleTypeDuration),
            0,
            1
        );
        const titleChars = Math.floor(this.titleFullText.length * titleP);
        const titleSlice = this.titleFullText.slice(0, titleChars);

        if (titleP < 1.0) {
            this.titleEl.innerHTML = `${titleSlice}<span class="intro-typing-cursor" aria-hidden="true"></span>`;
            this.subtitleEl.textContent = "";
            return;
        }

        this.titleEl.textContent = this.titleFullText;

        // 1.2. Escritura progresiva del subtítulo debajo del título
        const subP = THREE.MathUtils.clamp(
            (elapsed - this.subtitleStartDelay) / Math.max(0.05, this.subtitleTypeDuration),
            0,
            1
        );
        const subChars = Math.floor(this.subtitleFullText.length * subP);
        const subSlice = this.subtitleFullText.slice(0, subChars);

        if (subP < 1.0) {
            this.subtitleEl.innerHTML = `${subSlice}<span class="intro-typing-cursor" aria-hidden="true"></span>`;
        } else {
            this.subtitleEl.textContent = this.subtitleFullText;
            this.isTypingDone = true;
            this.revealEnterButton();
        }
    }

    update(dt) {
        if (this.hasEntered) return;
        if (!this.isTypingDone) {
            this.elapsed += dt;
            this.renderTypingState(this.elapsed);
        }
        if (this.isButtonRevealed) {
            this.updateButtonHoverAnimation(dt);
        }
    }

    triggerEnterTransition() {
        if (this.hasEntered || !this.isButtonRevealed) return;
        this.hasEntered = true;
        this.isTypingDone = true;
        this.isButtonHovered = false;

        // Garantizar que los textos estén completos sin cursor antes de ascender tras sus máscaras invisibles
        if (this.titleEl) {
            this.titleEl.textContent = this.titleFullText;
        }
        if (this.subtitleEl) {
            this.subtitleEl.textContent = this.subtitleFullText;
        }

        // 2.3. Contracción tipo iris out del botón de entrada
        if (this.enterBtnEl) {
            this.enterBtnEl.disabled = true;
            this.enterBtnEl.classList.add("is-iris-out");
        }

        // 2.1 y 2.2. Desplazamiento ascendente del título y subtítulo detrás de sus respectivas máscaras invisibles
        if (this.screenEl) {
            this.screenEl.classList.add("is-exiting");
            this.screenEl.setAttribute("aria-hidden", "true");
        }

        // Revelar suavemente el HUD superior mientras la cámara desciende hacia Valparaíso
        setTimeout(() => {
            document.body.classList.remove("is-intro-active");
        }, 320);

        setTimeout(() => {
            if (this.screenEl) {
                this.screenEl.classList.add("is-hidden");
            }
        }, 960);

        if (typeof this.onEnterCallback === "function") {
            this.onEnterCallback();
        }
    }
}

/**
 * Ordena espacialmente las bandas del modelo inicial (Valparaíso) de Noroeste a Sureste
 * para configurar la secuencia progresiva de caída en cascada tipo dominó (Sección 4.2).
 */
function prepareModelIntroDominoCascade(model) {
    if (!model || !model.bands) return;

    const sortedBands = [...model.bands].sort((a, b) => {
        const ax = a.config.position.x;
        const az = a.config.position.z;
        const bx = b.config.position.x;
        const bz = b.config.position.z;
        const scoreA = ax * 0.88 + az * 0.52;
        const scoreB = bx * 0.88 + bz * 0.52;
        return scoreA - scoreB;
    });

    const initialLeadDelay = 0.26;
    const dominoStaggerStep = 0.076;
    const bandCascadeDuration = 1.32;

    for (let i = 0; i < sortedBands.length; i++) {
        const delay = initialLeadDelay + i * dominoStaggerStep;
        sortedBands[i].prepareIntroCascade(delay, bandCascadeDuration);
    }
}

// ==========================================================
// 15. INICIALIZACIÓN, ALTERNANCIA DE MODELOS Y RENDERIZADO
// ==========================================================

function initInteractiveScene() {
    const container = document.getElementById("scene-container");
    const switchBtn = document.getElementById("model-switch-btn");
    const switchLabel = document.getElementById("model-switch-label");
    const geoCityEl = document.getElementById("geo-city-label");
    const geoNeighborhoodEl = document.getElementById("geo-neighborhood-label");
    const geoSurveyCountEl = document.getElementById("geo-survey-count");
    const formatSurveyCount = (n) => `${n} ${n === 1 ? "encuesta realizada" : "encuestas realizadas"}`;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        SCENE_CONFIG.camera.fov,
        window.innerWidth / window.innerHeight,
        SCENE_CONFIG.camera.near,
        SCENE_CONFIG.camera.far
    );
    applyCameraScreenCompositionOffset(camera);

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

    // 1. Construir fondo animado pixelizado e inicializar Valparaíso como primer modelo por defecto (Sección 3.1)
    const backgroundSystem = new PixelatedSerpentineBackground3D(scene, "valparaiso");
    const buenosAiresModel = createBuenosAiresModel(scene);
    const valparaisoModel = createValparaisoModel(scene);

    SCENE_REGISTRY.backgroundSystem = backgroundSystem;
    SCENE_REGISTRY.models["buenos-aires"] = buenosAiresModel;
    SCENE_REGISTRY.models["valparaiso"] = valparaisoModel;
    SCENE_REGISTRY.activeModelKey = "valparaiso";

    if (geoCityEl) geoCityEl.textContent = valparaisoModel.city;
    if (geoNeighborhoodEl) geoNeighborhoodEl.textContent = valparaisoModel.neighborhood;
    if (geoSurveyCountEl) geoSurveyCountEl.textContent = formatSurveyCount(valparaisoModel.surveyCount);
    if (switchLabel) {
        switchLabel.textContent = valparaisoModel.switchButtonText;
    }

    // Precompilar shaders de ambos modelos para garantizar cambio instantáneo sin tirones
    buenosAiresModel.rootGroup.visible = true;
    valparaisoModel.rootGroup.visible = true;
    renderer.compile(scene, camera);
    buenosAiresModel.rootGroup.visible = false;
    valparaisoModel.rootGroup.visible = true;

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

    // 3. Inicializar panel de información, cámara, interacción y filtros cromáticos sobre Valparaíso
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
        valparaisoModel.bands,
        infoPanel,
        cameraController
    );
    const filterController = new ChromaticFilterController(
        [buenosAiresModel, valparaisoModel],
        interactionManager
    );
    const howItWorksController = new HowItWorksWindowController();
    const screenStatusController = new ScreenStatusIndicatorController();
    enforceUniformFilterMenuDimensions();

    // Preparar la entrada inicial desde la pantalla introductoria:
    // - Superficie de Valparaíso intacta en su ubicación original
    // - Cámara posicionada en ángulo elevado lista para descender hacia Valparaíso
    // - Bandas de Valparaíso preparadas para caer en secuencia tipo dominó con sus bandas secundarias
    let isInitialCascadeSequenceLocked = true;
    if (switchBtn) {
        switchBtn.disabled = true;
    }
    interactionManager.setTransitionLocked(true);
    cameraController.setIntroWaitingPose();
    prepareModelIntroDominoCascade(valparaisoModel);

    const introController = new IntroScreenController(() => {
        // Iniciar el descenso cinematográfico de la cámara hacia Valparaíso y activar la caída dominó de bandas
        valparaisoModel.bands.forEach((b) => b.startIntroCascadeRun());
        cameraController.startIntroDescent(() => {
            // La cámara alcanzó su posición original; la interacción se desbloqueará al finalizar la última banda
        });
    });

    SCENE_REGISTRY.infoPanel = infoPanel;
    SCENE_REGISTRY.interactionManager = interactionManager;
    SCENE_REGISTRY.filterController = filterController;
    SCENE_REGISTRY.cameraController = cameraController;
    SCENE_REGISTRY.introController = introController;
    SCENE_REGISTRY.howItWorksController = howItWorksController;
    SCENE_REGISTRY.screenStatusController = screenStatusController;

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
                    outgoingModel.bands.forEach((b) => b.resetToRest(true));

                    // Asegurar que las bandas, etiquetas y filtros del nuevo modelo estén 100% listos antes del descenso
                    filterController.applyFiltersToAllModels();
                    incomingModel.bands.forEach((b) => {
                        b.resetToRest(true);
                        if (b.label) b.label.updateTransform(camera, 0);
                    });
                    if (fontsReadyResolved) {
                        incomingModel.bandLabelsById.forEach((lbl) => lbl.refreshChromaticColors());
                    }

                    incomingModel.rootGroup.visible = true;
                    SCENE_REGISTRY.activeModelKey = targetKey;
                    interactionManager.setActiveModelBands(incomingModel.bands);

                    // Actualizar identidad geográfica, cantidad de encuestas y etiqueta del botón conservando dimensiones uniformes del menú de filtros
                    if (geoCityEl) geoCityEl.textContent = incomingModel.city;
                    if (geoNeighborhoodEl) geoNeighborhoodEl.textContent = incomingModel.neighborhood;
                    if (geoSurveyCountEl) geoSurveyCountEl.textContent = formatSurveyCount(incomingModel.surveyCount);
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
        applyCameraScreenCompositionOffset(camera);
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

        if (introController) {
            introController.update(dt);
        }

        backgroundSystem.update(dt);
        interactionManager.update(cameraController.isDragging, dt);
        cameraController.update(dt, interactionManager.hasActiveBandInteraction());

        if (activeModel) {
            let anyFilterTransition = false;
            let anyIntroCascadePending = false;
            const activeBands = activeModel.bands;

            for (let i = 0; i < activeBands.length; i++) {
                const b = activeBands[i];
                const targetVis = b.isFilterEnabled ? 1.0 : 0.0;
                if (Math.abs(b.filterVisibility - targetVis) > 0.001) {
                    anyFilterTransition = true;
                }
                b.update(dt, camera);
                if (b.introCascadeActive) {
                    anyIntroCascadePending = true;
                }
            }

            // Sección 4.4: Habilitar interacción libre cuando todas las bandas principales y secundarias
            // hayan finalizado la secuencia dominó y la cámara haya completado su descenso inicial
            if (
                isInitialCascadeSequenceLocked &&
                introController &&
                introController.hasEntered &&
                !anyIntroCascadePending &&
                cameraController.transitionState === "NONE"
            ) {
                isInitialCascadeSequenceLocked = false;
                interactionManager.setTransitionLocked(false);
                if (switchBtn) {
                    switchBtn.disabled = false;
                }
                activeModel.triggerSurfaceReflection();
            }

            // Sección 3 y 4: Sincronizar el indicador de estado inferior izquierdo con el estado real de la pantalla
            if (screenStatusController) {
                let desiredAppState = "NORMAL_VIEW";
                if (isInitialCascadeSequenceLocked || (introController && !introController.hasEntered)) {
                    desiredAppState = "INTRO";
                } else if (cameraController.transitionState !== "NONE") {
                    desiredAppState = "MODEL_TRANSITION";
                } else if (interactionManager.selectedBand !== null || infoPanel.isOpen) {
                    desiredAppState = "BAND_SELECTED";
                }
                screenStatusController.setAppState(desiredAppState);
                screenStatusController.update(dt);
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
