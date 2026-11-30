import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont('Helvetica', 8)
        self.setFillColor(colors.HexColor('#64748b'))
        
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 755, 'Fábrica de Galletas María E.I.R.L. | Manual Técnico: Simulador Andon 4.0 + Odoo ERP')
            self.setStrokeColor(colors.HexColor('#cbd5e1'))
            self.setLineWidth(0.5)
            self.line(54, 747, 558, 747)
        
        # Footer
        page_str = f'Página {self._pageNumber} de {page_count}'
        self.drawRightString(558, 36, page_str)
        self.drawString(54, 36, 'Asignatura: Lean Manufacturing (NRC: 43741) — Memoria de Gemelo Digital')
        self.setStrokeColor(colors.HexColor('#cbd5e1'))
        self.setLineWidth(0.5)
        self.line(54, 48, 558, 48)
        self.restoreState()

pdf_path = r'e:\Simulación\Manual_Tecnico_Simulador_Andon_Odoo.pdf'
doc = SimpleDocTemplate(
    pdf_path,
    pagesize=letter,
    leftMargin=54,
    rightMargin=54,
    topMargin=54,
    bottomMargin=54
)

styles = getSampleStyleSheet()

title_style = ParagraphStyle(
    'DocTitle',
    parent=styles['Heading1'],
    fontName='Helvetica-Bold',
    fontSize=16,
    leading=20,
    textColor=colors.HexColor('#0f172a'),
    spaceAfter=4
)

subtitle_style = ParagraphStyle(
    'DocSubtitle',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=10.5,
    leading=14,
    textColor=colors.HexColor('#0284c7'),
    spaceAfter=8
)

meta_style = ParagraphStyle(
    'DocMeta',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8,
    leading=11.5,
    textColor=colors.HexColor('#475569'),
    spaceAfter=10
)

h1_style = ParagraphStyle(
    'H1',
    parent=styles['Heading2'],
    fontName='Helvetica-Bold',
    fontSize=11,
    leading=15,
    textColor=colors.HexColor('#1e293b'),
    spaceBefore=12,
    spaceAfter=5,
    keepWithNext=True
)

body_style = ParagraphStyle(
    'Body',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8.5,
    leading=12,
    textColor=colors.HexColor('#0f172a'),
    spaceAfter=5
)

bullet_style = ParagraphStyle(
    'Bullet',
    parent=body_style,
    leftIndent=12,
    firstLineIndent=-8,
    spaceAfter=3
)

table_header_style = ParagraphStyle(
    'TH',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=7.5,
    leading=9.5,
    textColor=colors.white,
    alignment=1
)

table_cell_style = ParagraphStyle(
    'TC',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=7.5,
    leading=9.5,
    textColor=colors.HexColor('#1e293b')
)

table_cell_bold = ParagraphStyle(
    'TCB',
    parent=table_cell_style,
    fontName='Helvetica-Bold'
)

story = []

# Title & Metadata
story.append(Paragraph('MANUAL TÉCNICO Y GUÍA OPERACIONAL DEL SIMULADOR', title_style))
story.append(Paragraph('Integración Sistema Andon 4.0 con Odoo ERP (Mantenimiento y Calidad)', subtitle_style))
story.append(Paragraph('<b>Caso:</b> Fábrica de Galletas María E.I.R.L. (Huancayo, Junín) &nbsp;|&nbsp; <b>Asignatura:</b> Lean Manufacturing (NRC: 43741)<br/><b>Entorno:</b> Antigravity Gemelo Digital &nbsp;|&nbsp; <b>URL Prototipo:</b> http://localhost:5173', meta_style))
story.append(HRFlowable(width='100%', thickness=1.5, color=colors.HexColor('#0284c7'), spaceAfter=8))

# 1. Resumen Ejecutivo
story.append(Paragraph('1. Resumen Ejecutivo y Ficha Técnica del Proyecto', h1_style))
story.append(Paragraph(
    'El presente documento detalla la fundamentación técnica, lógica de integración y resultados obtenidos '
    'por el prototipo digital que enlaza el <b>Control en la Fuente (Jidoka con Sistema Andon 4.0)</b> y el software de gestión '
    '<b>Odoo ERP v17 Community (Módulo de Mantenimiento / GMAO y Calidad)</b>, implementados en la Línea Continua L-01 de la '
    'Fábrica de Galletas María E.I.R.L. ubicada en Huancayo. El desarrollo erradica los tiempos muertos por reportes manuales '
    'y el control tardío de calidad, validando cuantitativamente las mejoras reportadas en la prueba piloto de 10 turnos (288 horas de operación).',
    body_style
))

# Ficha técnica table
ft_data = [
    [Paragraph('<b>Parámetro</b>', table_header_style), Paragraph('<b>Detalle Técnico del Proyecto</b>', table_header_style)],
    [Paragraph('Empresa y Planta', table_cell_bold), Paragraph('Fábrica de Galletas María E.I.R.L. — Huancayo, Junín, Perú.', table_cell_style)],
    [Paragraph('Línea Evaluada', table_cell_bold), Paragraph('Línea Continua L-01: Sobadora EQ-01, Laminadora LAM-01, Estampadora, Horno HOR-01, Empaque.', table_cell_style)],
    [Paragraph('Capacidad Evaluada', table_cell_bold), Paragraph('1,500,000 kg de masa al año (Costo directo estimado: S/ 3.50 por kg de masa).', table_cell_style)],
    [Paragraph('Presupuesto Total', table_cell_bold), Paragraph('S/ 4,000 ejecutados en 5 fases (5S: S/1,090 | Andon: S/1,280 | TPM: S/760 | Formación: S/410 | Imprevistos: S/460).', table_cell_style)],
    [Paragraph('Periodo Piloto', table_cell_bold), Paragraph('10 turnos de producción supervisados (288 horas de máquina operada, 1 falla registrada).', table_cell_style)],
    [Paragraph('Equipo de Trabajo', table_cell_bold), Paragraph('Sahory Velazco (Líder), Adrian Marcos (Calidad), Nayeli Tapahuasco (Mantenimiento), George De la Cruz (5S), Daniela Castillo (Flujo).', table_cell_style)],
]
t_ft = Table(ft_data, colWidths=[120, 384])
t_ft.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1e293b')),
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor('#f8fafc'), colors.white]),
    ('TOPPADDING', (0,0), (-1,-1), 2.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
]))
story.append(t_ft)
story.append(Spacer(1, 8))

# 2. Diagnóstico Inicial
story.append(Paragraph('2. Diagnóstico Inicial de Planta (Línea Base)', h1_style))
story.append(Paragraph(
    'A partir del Gemba Walk, Diagrama de Pareto, Ishikawa y los 5 Porqués (Capítulo 2 del informe), se identificó que el '
    '<b>70.05% de las fallas del laminado</b> (desgarros 35.03% y grosor irregular 35.02%) compartían una misma causa raíz: '
    'el ajuste manual y empírico de rodillos al ojo sin Procedimiento Operativo Estandarizado (POE) ni verificación en la fuente.',
    body_style
))
story.append(Paragraph('• <b>Control Reactivo al Final de Línea (Pág. 31):</b> La detección del producto no conforme ocurría recién en la mesa de empaque. Cuando el horno o laminado fluctuaban, tandas completas se quemaban o deformaban mientras avanzaban por la faja de enfriamiento, generándose pérdidas masivas antes de que el operario pudiera detener la línea.', bullet_style))
story.append(Paragraph('• <b>Merma de Galleta Horneada Basal:</b> Registraba un <b>6.0%</b> (1.81 kg descartados por cada 30.2 kg procesados), equivalentes a 90,000 kg y S/ 315,000 anuales.', bullet_style))
story.append(Paragraph('• <b>Paradas no Programadas:</b> 45 minutos perdidos por turno (9.4% de la jornada laboral de 480 min) por atascos y descalibraciones.', bullet_style))
story.append(Paragraph('• <b>Mantenimiento Reactivo:</b> Operación hasta que la máquina fallaba, arrojando un MTTR de 8.5 horas y una disponibilidad de apenas 81.2%.', bullet_style))
story.append(Paragraph('• <b>OEE Inicial Penalizado:</b> 62.4% (Disponibilidad 81.2% × Rendimiento 82.0% × Calidad 93.6%).', bullet_style))
story.append(Spacer(1, 8))

# 3. Matriz Maestra de Datos
story.append(Paragraph('3. Matriz Maestra de Datos Oficiales (Tabla 16, Pág. 44 del Informe)', h1_style))
story.append(Paragraph(
    'La siguiente tabla resume el balance comparativo exacto entre el Diagnóstico Inicial, la Meta Estratégica, '
    'el Resultado Obtenido en el piloto de 10 turnos y el porcentaje de Brecha Cerrada:',
    body_style
))

kpi_data = [
    [Paragraph('<b>Indicador (KPI)</b>', table_header_style), Paragraph('<b>Antes</b>', table_header_style), Paragraph('<b>Meta</b>', table_header_style), Paragraph('<b>Después</b>', table_header_style), Paragraph('<b>Variación</b>', table_header_style), Paragraph('<b>Brecha (%)</b>', table_header_style), Paragraph('<b>Sustento Informe</b>', table_header_style)],
    [Paragraph('OEE Global', table_cell_bold), Paragraph('62.4 %', table_cell_style), Paragraph('67.6 %', table_cell_style), Paragraph('<b>67.5 %</b>', table_cell_style), Paragraph('+5.1 pts', table_cell_style), Paragraph('<b>97.5 %</b>', table_cell_style), Paragraph('85.4% × 82% × 96.3% (Pág. 34)', table_cell_style)],
    [Paragraph('Disponibilidad (A)', table_cell_bold), Paragraph('81.2 %', table_cell_style), Paragraph('85.0 %', table_cell_style), Paragraph('<b>85.4 %</b>', table_cell_style), Paragraph('+4.2 pts', table_cell_style), Paragraph('<b>111.0 %</b>', table_cell_style), Paragraph('(480-25-45)/480 = 85.4% (Superó meta)', table_cell_style)],
    [Paragraph('Merma Final Galleta', table_cell_bold), Paragraph('6.0 %', table_cell_style), Paragraph('3.0 %', table_cell_style), Paragraph('<b>3.44 %</b>', table_cell_style), Paragraph('-42.7 %', table_cell_style), Paragraph('<b>85.3 %</b>', table_cell_style), Paragraph('Rango piloto 2.8% a 3.8% (Pág. 32)', table_cell_style)],
    [Paragraph('Paradas por Atascos', table_cell_bold), Paragraph('45 min', table_cell_style), Paragraph('20 min', table_cell_style), Paragraph('<b>25 min</b>', table_cell_style), Paragraph('-44.4 %', table_cell_style), Paragraph('<b>80.0 %</b>', table_cell_style), Paragraph('Ahorro de 20 min/turno (Pág. 32)', table_cell_style)],
    [Paragraph('MTBF (Confiabilidad)', table_cell_bold), Paragraph('160 h', table_cell_style), Paragraph('335 h', table_cell_style), Paragraph('<b>288 h</b>', table_cell_style), Paragraph('+80.0 %', table_cell_style), Paragraph('<b>73.1 %</b>', table_cell_style), Paragraph('288 h operadas / 1 falla (Pág. 34)', table_cell_style)],
    [Paragraph('MTTR (Reparación)', table_cell_bold), Paragraph('8.5 h', table_cell_style), Paragraph('4.2 h', table_cell_style), Paragraph('<b>5.8 h</b>', table_cell_style), Paragraph('-31.8 %', table_cell_style), Paragraph('<b>62.8 %</b>', table_cell_style), Paragraph('5.8 h reparación / 1 falla (Pág. 34)', table_cell_style)],
    [Paragraph('Defectos Laminado', table_cell_bold), Paragraph('8.0 %', table_cell_style), Paragraph('3.0 %', table_cell_style), Paragraph('<b>3.6 %</b>', table_cell_style), Paragraph('-55.0 %', table_cell_style), Paragraph('<b>88.1 %</b>', table_cell_style), Paragraph('1 kg de 27.8 kg re-laminado (Pág. 30)', table_cell_style)],
    [Paragraph('Productividad Parcial', table_cell_bold), Paragraph('1.26 kg/hh', table_cell_style), Paragraph('1.80 kg/hh', table_cell_style), Paragraph('<b>1.74 kg/hh</b>', table_cell_style), Paragraph('+37.9 %', table_cell_style), Paragraph('<b>88.4 %</b>', table_cell_style), Paragraph('Medido con 2 operarios (Pág. 30)', table_cell_style)],
]
t_kpi = Table(kpi_data, colWidths=[88, 44, 44, 52, 48, 56, 172])
t_kpi.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0284c7')),
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('ALIGN', (1,1), (5,-1), 'CENTER'),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor('#f8fafc'), colors.white]),
    ('TOPPADDING', (0,0), (-1,-1), 2.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
]))
story.append(t_kpi)
story.append(Spacer(1, 8))

# 4. Arquitectura y Funcionamiento
story.append(Paragraph('4. Arquitectura y Dinámica de Funcionamiento del Prototipo', h1_style))
story.append(Paragraph(
    'El prototipo opera en <b>Vista Dual</b> integrando de forma bidireccional el hardware de planta con el ERP corporativo:',
    body_style
))
story.append(Paragraph('<b>A. Estandarización de Productos (Tabla 07, Pág. 29):</b><br/>'
                       '• <i>Galleta María Tradicional:</i> Espesor estándar 1.8 mm ± 0.2 mm (Límite crítico: > 2.0 mm). Pasos POE: 6 mm ➔ 3.5 mm ➔ 1.8 mm.<br/>'
                       '• <i>Galleta Integral PAE:</i> Espesor estándar 2.2 mm ± 0.2 mm (Límite crítico: > 2.4 mm). Pasos POE: 7 mm ➔ 4 mm ➔ 2.2 mm.', bullet_style))
story.append(Paragraph('<b>B. Código de Estados Andon (Tabla 09, Pág. 32):</b><br/>'
                       '• <i>Verde:</i> Espesor y tostado dentro de rango. Operación continua y faja activa a 4.8 m/min.<br/>'
                       '• <i>Amarillo:</i> Tono o temperatura cerca del límite. Aviso preventivo para que el operario reajuste sin detener línea.<br/>'
                       '• <i>Rojo:</i> Sensor óptico detecta grosor > 2.0 mm o galleta quemada. <b>El relé detiene la faja en 0 segundos</b> y suena la alarma.', bullet_style))
story.append(Paragraph('<b>C. Interoperabilidad IoT con Odoo ERP v17:</b><br/>'
                       'Al dispararse la falla roja, el puente IoT transmite la señal GPIO y crea automáticamente la Orden de Trabajo (ej. <b>ALT-01</b>) en la columna <i>Nueva Solicitud</i> de Odoo. '
                       'El técnico atiende la orden (pasando a <i>En Progreso</i>), tipifica la causa raíz (<i>Desalineación de rodillos</i>) y aplica la acción del informe '
                       '(<i>Calibración con vernier digital según cartilla POE</i>). Al pulsar <b>Cerrar OT y Rearmar Andon</b>, Odoo envía la señal de retorno que libera el relé, apaga la sirena, devuelve la torre a <b>VERDE</b> y reanuda la faja transportadora sin burocracia.', bullet_style))
story.append(Spacer(1, 8))

# 5. Mantenimiento TPM
story.append(Paragraph('5. Mantenimiento Productivo Total (TPM) y Registro en Odoo', h1_style))
story.append(Paragraph(
    'El informe establece que nada debe depender de la memoria de los trabajadores. En Odoo ERP se cargaron dos planes estructurados:',
    body_style
))
story.append(Paragraph('• <b>Rutina Pre-turno de 10 min (Tabla 10, Pág. 33):</b> Ejecutada diariamente por el operario antes de arrancar la jornada. Sobadora (limpieza tolva/rodillos 2 min, inspección fajas 1 min, tornillería 1 min) + Laminadora (limpieza rodillos/escala 2 min, lubricar cadenas con grasa grado alimentario 2 min, tensión fajas 1 min, prueba de ruidos 1 min).', bullet_style))
story.append(Paragraph('• <b>Plan Mensual Técnico Especializado (Tabla 11, Pág. 34):</b> Inspección termográfica de motores, análisis de vibraciones en rodamientos sellados y verificación de paralelismo de rodillos, calculando automáticamente en Odoo los valores de <b>MTBF (288 h)</b> y <b>MTTR (5.8 h)</b>.', bullet_style))
story.append(Spacer(1, 8))

# 6. Evaluación Económica
story.append(Paragraph('6. Evaluación Económica, Retorno de Inversión (ROI) y Sostenibilidad', h1_style))
story.append(Paragraph(
    'El proyecto se fundamenta en el modelo <b>Green Lean</b> (Sección 5.3, Pág. 47-49 del informe), demostrando que una intervención de bajo costo genera un impacto económico y ambiental extraordinario:',
    body_style
))

econ_data = [
    [Paragraph('<b>Concepto Financiero / Sostenibilidad</b>', table_header_style), Paragraph('<b>Línea Base (Antes)</b>', table_header_style), Paragraph('<b>Meta Proyecto</b>', table_header_style), Paragraph('<b>Resultado Piloto (Después)</b>', table_header_style)],
    [Paragraph('Merma final de galleta horneada', table_cell_bold), Paragraph('6.0 %', table_cell_style), Paragraph('3.0 %', table_cell_style), Paragraph('<b>3.44 %</b>', table_cell_style)],
    [Paragraph('Masa y galleta descartadas al año', table_cell_bold), Paragraph('90,000 kg', table_cell_style), Paragraph('45,000 kg', table_cell_style), Paragraph('<b>51,600 kg</b>', table_cell_style)],
    [Paragraph('Costo anual de la merma (a S/ 3.50/kg)', table_cell_bold), Paragraph('S/ 315,000', table_cell_style), Paragraph('S/ 157,500', table_cell_style), Paragraph('<b>S/ 180,600</b>', table_cell_style)],
    [Paragraph('<b>Pérdida anual evitada (Galleta salvada)</b>', table_cell_bold), Paragraph('—', table_cell_style), Paragraph('45,000 kg', table_cell_style), Paragraph('<b>38,400 kg / año</b> (25.6 kg / ton)', table_cell_style)],
    [Paragraph('<b>Ahorro Anual Neto Frente a Línea Base</b>', table_cell_bold), Paragraph('—', table_cell_style), Paragraph('S/ 157,500', table_cell_style), Paragraph('<b>S/ 134,400 / año</b>', table_cell_style)],
    [Paragraph('Presupuesto Total Invertido', table_cell_bold), Paragraph('—', table_cell_style), Paragraph('S/ 4,000', table_cell_style), Paragraph('<b>S/ 4,000</b> (Fases 1 a 5 ejecutadas)', table_cell_style)],
    [Paragraph('<b>Retorno de la Inversión (ROI Año 1)</b>', table_cell_bold), Paragraph('—', table_cell_style), Paragraph('—', table_cell_style), Paragraph('<b>3,260 %</b>', table_cell_style)],
    [Paragraph('<b>Periodo de Recuperación de Inversión</b>', table_cell_bold), Paragraph('—', table_cell_style), Paragraph('—', table_cell_style), Paragraph('<b>11 días</b> (0.36 a 0.4 meses)', table_cell_style)],
    [Paragraph('Relación Beneficio / Costo (B/C)', table_cell_bold), Paragraph('—', table_cell_style), Paragraph('—', table_cell_style), Paragraph('<b>33.6</b>', table_cell_style)],
]
t_econ = Table(econ_data, colWidths=[160, 80, 80, 184])
t_econ.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0d9488')),
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor('#f8fafc'), colors.white]),
    ('TOPPADDING', (0,0), (-1,-1), 2.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
]))
story.append(t_econ)
story.append(Spacer(1, 6))
story.append(Paragraph('• <b>Sostenibilidad Ambiental:</b> Se evita la descomposición de 38.4 toneladas de residuos orgánicos anuales y el gasto inútil de gas y electricidad en hornear producto defectuoso.', bullet_style))
story.append(Paragraph('• <b>Sostenibilidad Social:</b> Cumplimiento estricto de la <b>Ley N.º 29783 (Ley de SST del Perú)</b> mediante 10 horas anuales de formación estructurada por operario (4 talleres de 1.5 h y 16 microsesiones de 15 min), reduciendo la fatiga laboral y riesgos de atrapamiento.', bullet_style))
story.append(Spacer(1, 8))

# 7. Lecciones Aprendidas
story.append(Paragraph('7. Lecciones Aprendidas y Conclusiones del Equipo (Pág. 55-56)', h1_style))
story.append(Paragraph(
    '1. <b>Estandarizar antes de sensorizar:</b> Como cita el informe, instalar sensores sin disciplina previa habría provocado falsos disparos continuos. La aplicación previa de 5S y cartillas POE con vernier digital fue el requisito indispensable para que el Andon funcionara con estabilidad.<br/>'
    '2. <b>El valor del Gemba Walk:</b> Observar la operación en vivo reveló microparadas que no estaban documentadas en ningún registro administrativo previo.<br/>'
    '3. <b>Viabilidad Tecnológica:</b> Se demostró que la integración de hardware de bajo costo con software de código abierto (Odoo Community) es plenamente aplicable en la pequeña y mediana industria alimentaria peruana.',
    body_style
))

doc.build(story, canvasmaker=NumberedCanvas)
print('PDF generated successfully at:', pdf_path)
