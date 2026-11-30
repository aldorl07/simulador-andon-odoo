# MANUAL TÉCNICO Y GUÍA OPERACIONAL DEL SIMULADOR
## Integración Sistema Andon 4.0 con Odoo ERP (Mantenimiento y Calidad)
### Caso de Aplicación: Fábrica de Galletas María E.I.R.L. (Huancayo, Junín – Perú)
**Asignatura:** Lean Manufacturing (NRC: 43741)  
**Semestre Académico:** 2026-20  
**Fecha de Validación:** Noviembre 2026  
**Acceso al Prototipo Web:** [http://localhost:5173](http://localhost:5173) | Repositorio GitHub: [simulador-andon-odoo](https://github.com/aldorl07/simulador-andon-odoo)

---

## 1. Resumen Ejecutivo y Ficha Técnica del Proyecto

El presente proyecto de ingeniería industrial aborda una de las fallas operacionales más comunes en la manufactura de alimentos: la **latencia y desconexión entre la detección física de defectos en planta y los sistemas de gestión empresarial (ERP)**. 

En la Fábrica de Galletas María E.I.R.L. (Huancayo), las decisiones operativas se tomaban de forma empírica y reactiva al final de la línea, provocando pérdidas millonarias en mermas, microparadas continuas y un bajo índice de Efectividad Global de Equipos (OEE).

Para solucionar esta causa raíz, se diseñó e implementó un **Gemelo Digital Operativo** que enlaza:
1. **Control de Calidad en la Fuente (Jidoka):** Sensores ópticos y Torre Semafórica Andon tri-estado con relé de seguridad que detiene la faja transportadora en 0 segundos ante descalibraciones.
2. **Gestión Digital de Mantenimiento y Calidad:** Software Odoo ERP v17 Community, automatizando la creación de órdenes de trabajo (OT) correctivas y preventivas mediante protocolos IoT.
3. **Disciplina Operacional Lean:** Metodología 5S, Procedimientos Operativos Estandarizados (POE) con vernier digital en rodillos y rutinas de Mantenimiento Productivo Total (TPM).

### Ficha Técnica del Caso de Estudio:
* **Empresa:** Fábrica de Galletas María E.I.R.L.
* **Ubicación:** Huancayo, Junín, Perú.
* **Línea Evaluada:** Línea Continua L-01 (Capacidad nominal: 1,500,000 kg de masa al año).
* **Costo estimado de la masa procesada:** S/ 3.50 por kg.
* **Presupuesto Total Ejecutado:** S/ 4,000 (Fases 1 a 5).
* **Periodo de Prueba Piloto:** 10 turnos de trabajo continuo (288 horas de máquina operada).

---

## 2. Diagnóstico Inicial de Planta (Línea Base)

A través de las herramientas de diagnóstico industrial documentadas en el Capítulo 2 del informe (*Gemba Walk, Mapa de Flujo de Valor - VSM, Diagrama de Pareto, Diagrama de Ishikawa y análisis de los 5 Porqués*), se determinó que el **70.05% de los errores en laminado** (agujeros/desgarros 35.03% y espesor irregular 35.02%) provenían del ajuste manual y empírico de rodillos "al ojo".

### Principales Limitaciones Detectadas:
1. **Control Reactivo Tardío en Empaque (Pág. 31):** No existía control de espesor previo al horno. Cuando la masa se descalibraba o el horno fluctuaba, toda la tanda avanzaba por la faja de enfriamiento quemándose o deformándose; recién en la mesa de empaque el operario identificaba el defecto y descartaba el lote.
2. **Alta Merma de Galleta Horneada:** Nivel basal del **6.0%** (1.81 kg descartados por cada tanda de 30.2 kg), representando una pérdida anual de **90,000 kg** de alimento y un costo directo de **S/ 315,000 al año**.
3. **Paradas no Programadas:** Acumulaban **45 minutos por turno** de 8 horas (9.4% de la jornada laboral) debido a atascos de masa, roturas de cadena y desalineación de rodillos.
4. **Mantenimiento Reactivo ("Hasta que rompa"):** Disponibilidad operativa de apenas **81.2%**, MTBF de **160 horas** y MTTR prolongado de **8.5 horas por falla** debido a reportes verbales tardíos.
5. **OEE Basal:** Situado en un deficiente **62.4%** ($81.2\% \text{ Disponibilidad} \times 82.0\% \text{ Rendimiento} \times 93.6\% \text{ Calidad}$).

---

## 3. Arquitectura del Simulador y Elementos en Pantalla

El simulador cuenta con una arquitectura modular interactiva dividida en 3 bloques funcionales:

```
┌────────────────────────────────────────────────────────────────────────────────┐
│                         ARQUITECTURA DEL GEMELO DIGITAL                        │
└────────────────────────────────────────────────────────────────────────────────┘

  [ MÓDULO 1: PLANTA Y ANDON 4.0 ]                 [ MÓDULO 2: ODOO ERP v17 ]
  ┌───────────────────────────────┐               ┌───────────────────────────────┐
  │ • Torre Andon LED (V / A / R) │               │ • Tablero Kanban de OTs:      │
  │ • Relé de corte instantáneo   │               │   - Nueva Solicitud (Auto)    │
  │ • 5 Estaciones de Trabajo:    │   PUENTE IoT  │   - En Progreso (Atención)    │
  │   - EQ-01: Sobadora           │ ────────────> │   - Reparado / Resuelto       │
  │   - LAM-01: Laminadora (Vernier)│ GPIO/OPC-UA │ • Módulo GMAO Mantenimiento   │
  │   - EST-01: Estampadora       │ <──────────── │ • Módulo de Calidad           │
  │   - HOR-01: Horno Continuo    │   Señal de    │ • Métricas en Vivo:           │
  │   - ENF-01: Empaque           │    Rearme     │   MTBF (288h), MTTR (5.8h),   │
  │ • Sensores Ópticos en Vivo    │               │   Disponibilidad (85.4%)      │
  └───────────────────────────────┘               └───────────────────────────────┘
                                  │               │
                                  ▼               ▼
  ┌───────────────────────────────────────────────────────────────────────────────┐
  │                   MÓDULO 3: DASHBOARD DE KPIS INDUSTRIALES                    │
  │ • Gráfico de Barras Oficial (Tabla 16: Línea Base vs. Meta vs. Piloto)        │
  │ • Pareto Dinámico 80/20 de Causas Raíz alimentado por órdenes cerradas        │
  │ • Matriz Económica: S/ 134,400 Ahorro Anual | ROI 3,260% en 11 días           │
  └───────────────────────────────────────────────────────────────────────────────┘
```

### Parámetros Estandarizados por Tipo de Producto (Tabla 07, Pág. 29):
El usuario puede alternar en la barra superior entre los dos productos oficiales:
* **Galleta María Tradicional:**
  * *Espesor nominal objetivo:* **1.8 mm ± 0.2 mm** (Rango aceptable: 1.6 mm a 2.0 mm).
  * *Límite crítico de disparo Andon:* **> 2.0 mm**.
  * *Secuencia de rodillos POE:* Paso 1 (6 mm) $\rightarrow$ Paso 2 (3.5 mm) $\rightarrow$ Paso 3 (1.8 mm).
* **Galleta Integral PAE (Programa de Alimentación Escolar):**
  * *Espesor nominal objetivo:* **2.2 mm ± 0.2 mm** (Rango aceptable: 2.0 mm a 2.4 mm).
  * *Límite crítico de disparo Andon:* **> 2.4 mm**.
  * *Secuencia de rodillos POE:* Paso 1 (7 mm) $\rightarrow$ Paso 2 (4 mm) $\rightarrow$ Paso 3 (2.2 mm).

### Código de Estados de la Torre Andon (Tabla 09, Pág. 32):
* 🟢 **Verde (Normal):** Espesor y color dentro de tolerancia. Faja en marcha a velocidad constante (4.8 m/min). El sensor no dispara relé.
* 🟡 **Amarillo (Alerta Preventiva):** Tostado acercándose al límite o variación térmica en zona 2 del horno. El operario realiza reajustes preventivos en los controles sin detener la línea.
* 🔴 **Rojo (Parada Automática por Calidad / Falla):** Activación por espesor descalibrado (>2.0 mm) o galleta quemada. **El relé desactiva el contactor del motor de la faja en 0 segundos**, suena la alarma sonora industrial y se despacha la orden inmediata a Odoo ERP.

---

## 4. Matriz Maestra de Datos Oficiales (Informe vs. Simulador)

Todos los valores numéricos desplegados en el software corresponden al informe final:

| Indicador Operacional (KPI) | Línea Base (Antes) | Meta Estratégica | Resultado Piloto (Después) | Variación Porcentual | Brecha Cerrada (%) | Fuente en Informe |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Efectividad Global (OEE)** | **62.4 %** | 67.6 % | **67.5 %** | **+5.1 puntos** | **97.5 %** | **Pág. 34 y 44** |
| **Disponibilidad de Línea (A)** | **81.2 %** | 85.0 % | **85.4 %** *(Superó meta)* | **+4.2 puntos** | **111.0 %** | **Pág. 34 y 44** |
| **Merma Final de Galleta** | **6.0 %** | 3.0 % | **3.44 %** *(Piloto: 2.8% a 3.8%)* | **-42.7 %** | **85.3 %** | **Pág. 32 y 44** |
| **Paradas por Atascos / Roturas**| **45 min/turno**| 20 min/turno | **25 min/turno** | **-44.4 %** | **80.0 %** | **Pág. 32 y 44** |
| **MTBF (Confiabilidad)** | **160 h** | 335 h | **288 h** | **+80.0 %** | **73.1 %** | **Pág. 34 y 44** |
| **MTTR (Tiempo Reparación)** | **8.5 h** | 4.2 h | **5.8 h** *(2.7 h menos)* | **-31.8 %** | **62.8 %** | **Pág. 34 y 44** |
| **Defectos del Laminado (Masa)**| **8.0 %** | 3.0 % | **3.6 %** *(1 kg de 27.8 kg)* | **-55.0 %** | **88.1 %** | **Pág. 30 y 44** |
| **Productividad del Laminado** | **1.26 kg/h-h**| 1.80 kg/h-h | **1.74 kg/h-h** *(2 operarios)* | **+37.9 %** | **88.4 %** | **Pág. 30 y 44** |
| **Tasa de Producción de Masa** | **34.29 kg/h** | — | **38.17 kg/h** | **+11.3 %** | — | **Pág. 30 y 31** |

$$\text{Fórmula de Brecha Cerrada: } \text{Brecha Cerrada (\%)} = \frac{\text{Después} - \text{Antes}}{\text{Meta} - \text{Antes}} \times 100$$

$$\text{Sustento Matemático del OEE Final: } \text{OEE} = 85.4\%\ (\text{Disp.}) \times 82.0\%\ (\text{Rend.}) \times 96.3\%\ (\text{Calidad}) = \mathbf{67.5\%}$$

---

## 5. Dinámica de Funcionamiento e Interacción Paso a Paso

Para comprobar la operatividad del sistema en [http://localhost:5173](http://localhost:5173), se ejecutan las siguientes acciones:

### Paso 1: Disparo de Anomalía en Planta (Jidoka)
1. En la parte inferior izquierda (**Panel de Escenarios**), hacer clic sobre:  
   `[Rojo] Falla Calidad: Lámina fuera de espesor crítico (>2.0 mm)`.
2. **Comportamiento del sistema:**
   * La lectura del sensor óptico de la laminadora salta a **2.18 mm** (en rojo).
   * La Torre Andon conmuta a **ROJO** y suena la alarma industrial.
   * El relé abre el circuito y **detiene la faja transportadora en 0 segundos**.
   * Se inicia el cronómetro de tiempo muerto.
   * En Odoo ERP (panel derecho), en la columna **"Nueva Solicitud"**, aparece la orden **`ALT-01`** parpadeando en rojo.

### Paso 2: Recepción y Atención en Odoo ERP v17
1. Hacer clic sobre la tarjeta **`ALT-01`** en Odoo.
2. Presionar el botón superior: **`Iniciar Atención (Pasar a En Progreso)`**.
3. La orden pasa a la columna central y queda asignada al responsable de turno (**Nayeli Tapahuasco**).

### Paso 3: Resolución Técnica y Rearme Automático
1. En el campo *Causa Raíz*, verificar o seleccionar: **`Desalineación de rodillos`**.
2. Presionar **`Autocompletar sugerencia técnica`** para cargar el procedimiento estandarizado:  
   *`Calibración con vernier digital y escala milimetrada a 1.80 mm según cartilla POE`*.
3. Presionar el botón verde: **`Cerrar OT y Rearmar Andon`**.
4. **Respuesta en planta:**
   * La orden pasa a la columna *Reparado / Resuelto*.
   * Se envía la señal de retorno al relé de seguridad: la alarma se silencia, la Torre Andon regresa a **VERDE** y la faja transportadora reanuda su marcha continua.

---

## 6. Configuración de Odoo ERP y Mantenimiento TPM

El simulador refleja la digitalización de las rutinas de mantenimiento acordadas con la planta:

### A. Rutina de Mantenimiento Pre-turno de 10 min (Tabla 10, Pág. 33):
Ejecutada por el operario antes de iniciar la jornada:
1. *Sobadora (2 min):* Limpieza de restos de masa adherida en tolva y rodillos.
2. *Sobadora (1 min):* Inspección visual de fajas y protecciones de seguridad.
3. *Sobadora (1 min):* Revisión de tornillería visible.
4. *Laminadora (2 min):* Limpieza de rodillos, mesa y escala acrílica milimetrada.
5. *Laminadora (2 min):* Lubricación de cadenas con grasa de grado alimentario.
6. *Laminadora (1 min):* Verificación de tensión de fajas.
7. *Laminadora (1 min):* Prueba de funcionamiento y descarte de ruidos/vibraciones anormales.

### B. Plan Mensual Técnico Especializado (Tabla 11, Pág. 34):
* Inspección de rodamientos sellados mediante análisis termográfico y vibraciones.
* Calibración de paralelismo de rodillos laminadores.
* Actualización mensual automatizada de los indicadores **MTBF (288 h)** y **MTTR (5.8 h)** en la base de datos de Odoo.

---

## 7. Evaluación de Sostenibilidad y Retorno Económico

El impacto del proyecto fue cuantificado bajo el modelo **Green Lean** (Pág. 47-51 del informe):

### A. Sostenibilidad Económica (Inversión vs. Ahorro Anual):
* **Presupuesto Total Ejecutado:** **S/ 4,000** (5S: S/ 1,090 | Andon: S/ 1,280 | TPM/Odoo: S/ 760 | Formación: S/ 410 | Imprevistos: S/ 460).
* **Masa anual procesada:** 1,500,000 kg/año a S/ 3.50/kg.
* **Merma antes de la mejora:** 6.0% = 90,000 kg/año (Costo: S/ 315,000).
* **Merma después de la mejora:** 3.44% = 51,600 kg/año (Costo: S/ 180,600).
* **Pérdida anual evitada (Ahorro en masa):** **38,400 kg de galleta salvada al año** (25.6 kg evitados por cada 1,000 kg producidos).
* **Ahorro monetario anual neto:**
  $$\text{Ahorro Anual} = (6.0\% - 3.44\%) \times 1,500,000\text{ kg} \times \text{S/ } 3.50\text{/kg} = \mathbf{\text{S/ } 134,400\text{ al año}}$$
* **Retorno de la Inversión (ROI en el Año 1):**
  $$\text{ROI} = \frac{\text{S/ } 134,400 - \text{S/ } 4,000}{\text{S/ } 4,000} \times 100 = \mathbf{3,260\%}$$
* **Periodo de Recuperación del Capital:** **11 días** (0.36 a 0.4 meses).
* **Relación Beneficio / Costo:** **33.6**.

### B. Sostenibilidad Ambiental y Social:
* **Ambiental:** Se evita la generación de **38.4 toneladas anuales de residuos orgánicos descartados** y el consumo inútil de energía térmica y eléctrica en el horno continuo.
* **Social:** Cumplimiento de la **Ley N.º 29783 (Ley de SST del Perú)** con **10 horas anuales de formación estructurada por operario** (4 talleres trimestrales de 1.5 h y 16 microsesiones de 15 min), reduciendo la fatiga laboral y previniendo riesgos de atrapamiento en rodillos.

---

## 8. Roles y Responsabilidades del Equipo (Pág. 41)

El proyecto fue desarrollado y ejecutado por el equipo multidisciplinario de la asignatura Lean Manufacturing:
* **Sahory Velazco Chucos (Líder del Proyecto):** Coordinación con la gerencia, gestión presupuestal (S/ 4,000) y consolidación del OEE global (67.5%).
* **Adrian Marcos Cajincho (Responsable de Calidad):** Implementación del control Andon, ajuste de sensores ópticos y mitigación de merma (3.44%).
* **Nayeli Tapahuasco Roman (Responsable de Mantenimiento):** Administración de Odoo ERP, digitalización de rutinas preventivas y seguimiento de MTBF/MTTR.
* **George De la Cruz Rojas (Analista de Productividad y 5S):** Diseño de cartillas POE con vernier digital y auditorías de orden en laminado (productividad a 1.74 kg/h-h).
* **Daniela Castillo Quispealaya (Coordinadora de Flujo):** Seguimiento del WIP y balanceo de estaciones de trabajo.

---

## 9. Lecciones Aprendidas Clave (Pág. 55 del informe)

1. **"Estandarizar antes de sensorizar":** El Pareto demostró que las fallas compartían la misma causa raíz (ajuste manual). Si no se implementaban primero las 5S y el POE con vernier, el sistema Andon se habría detenido continuamente por desorden operativo.
2. **El Valor del Gemba Walk:** Observar directamente el puesto de laminado reveló microparadas y reprocesos que no figuraban en ningún registro administrativo previo.
3. **Validación de Tendencia en el Piloto:** Al registrarse 1 sola falla en 288 horas durante los 10 turnos de prueba, los valores de MTBF (288 h) y MTTR (5.8 h) representan una tendencia de confiabilidad sumamente positiva que continuará auditándose mensualmente en Odoo ERP.
