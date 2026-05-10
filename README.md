<div align="center">

<!-- Banner SVG embebido para que se vea directamente en GitHub sin assets externos -->
<img alt="Calculadora de Carga Wattson" width="100%" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='360' viewBox='0 0 1200 360'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23101820'/><stop offset='0.55' stop-color='%23182633'/><stop offset='1' stop-color='%234fb3ff'/></linearGradient><filter id='s' x='-20%25' y='-20%25' width='140%25' height='140%25'><feDropShadow dx='0' dy='14' stdDeviation='18' flood-color='%23000000' flood-opacity='0.35'/></filter></defs><rect width='1200' height='360' rx='34' fill='url(%23g)'/><circle cx='1030' cy='70' r='150' fill='%237cc8ff' opacity='0.16'/><circle cx='130' cy='320' r='190' fill='%2347d16c' opacity='0.10'/><g filter='url(%23s)'><rect x='130' y='92' width='260' height='148' rx='30' fill='%230f1720' stroke='%2342586d' stroke-width='6'/><rect x='390' y='132' width='32' height='68' rx='10' fill='%234fb3ff'/><rect x='158' y='122' width='196' height='88' rx='20' fill='%2347d16c'/><path d='M268 106 L224 176 H264 L238 228 L314 150 H270 Z' fill='%23ffca3a'/></g><text x='470' y='135' font-family='Arial, Helvetica, sans-serif' font-size='54' font-weight='800' fill='%23f4f7fb'>Calculadora de Carga</text><text x='470' y='197' font-family='Arial, Helvetica, sans-serif' font-size='70' font-weight='900' fill='%234fb3ff'>Wattson</text><text x='474' y='252' font-family='Arial, Helvetica, sans-serif' font-size='28' fill='%23b8c7d6'>Calcula los amperios necesarios según tu batería y tiempo disponible</text></svg>" />

# ⚡ Calculadora de Carga Wattson

### Calcula a cuántos amperios cargar una batería según el modelo seleccionado, el porcentaje actual, el objetivo y las horas disponibles.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)
![Responsive](https://img.shields.io/badge/Responsive-S%C3%AD-47D16C?style=for-the-badge)
![Sin dependencias](https://img.shields.io/badge/Sin_dependencias-100%25_vanilla-4FB3FF?style=for-the-badge)

</div>

---

## 📌 Descripción

**Calculadora de Carga Wattson** es una aplicación web sencilla, rápida y responsive que ayuda a estimar los **amperios necesarios** para cargar una batería desde un porcentaje actual hasta un porcentaje objetivo dentro de un tiempo determinado.

La aplicación está pensada para introducir estos datos:

- 🔋 **Modelo de batería**: W2_3 (200 kWh), W4 (175 kWh) o C-GO (165 kWh).
- 🔋 **Batería actual** en porcentaje.
- 🎯 **Batería objetivo** en porcentaje.
- ⏱️ **Horas disponibles** para realizar la carga.

Con esa información, calcula la intensidad aproximada en amperios que habría que configurar.

---

## ✨ Características

| Característica | Descripción |
|---|---|
| ⚡ Cálculo automático | Estima los amperios necesarios para alcanzar la carga objetivo según el modelo de batería seleccionado. |
| 🛡️ Validación de datos | Comprueba porcentajes válidos, horas positivas y objetivo mayor que la carga actual. |
| 🚦 Avisos inteligentes | Muestra advertencias si se supera el máximo permitido de amperios. |
| 📱 Diseño responsive | Se adapta a móviles, tablets y escritorio. |
| 🎨 Interfaz moderna | Tarjeta central, colores oscuros y estados visuales para resultados. |
| 🧩 Sin frameworks | Hecha solo con HTML, CSS y JavaScript vanilla. |

---

## 🖼️ Vista previa

<div align="center">

```text
┌──────────────────────────────────────────────┐
│              Calcula carga Wattson            │
│  Calcula a cuántos amperios cargar la batería │
│                                              │
│  Modelo batería         (•) W2_3 ( ) W4 ( ) C-GO │
│  Batería actual (%)     [ Ej: 20        ]     │
│  Batería objetivo (%)   [ Ej: 100       ]     │
│  Horas disponibles      [ Ej: 3         ]     │
│                                              │
│             [ Calcular amperios ]             │
│                                              │
│       Para cargar del 20% al 100% en 3 h      │
│                  80.0 A                       │
└──────────────────────────────────────────────┘
```

</div>

---

## 🧮 ¿Cómo funciona el cálculo?

La aplicación utiliza estos valores de referencia definidos en `app.js`:

```js
const MAX_AMPS = 150;
const FULL_CHARGE_HOURS_AT_MAX = 2;
const REFERENCE_BATTERY_CAPACITY_KWH = 200;
```

Esto significa que:

- El máximo permitido es **150 A**.
- Una carga completa al máximo se estima en **2 horas** para una batería de referencia de **200 kWh**.
- El cálculo escala proporcionalmente según la capacidad del modelo seleccionado.

La fórmula utilizada es:

```text
amperios requeridos =
MAX_AMPS × FULL_CHARGE_HOURS_AT_MAX × factor_capacidad × porcentaje_a_cargar / horas_disponibles
```

Donde:

```text
factor_capacidad = capacidad_batería_kWh / 200
porcentaje_a_cargar = (batería_objetivo - batería_actual) / 100
```

### Ejemplo

Si quieres cargar el modelo **W2_3 (200 kWh)** del **20%** al **100%** en **3 horas**:

```text
factor capacidad = 200 / 200 = 1
porcentaje a cargar = (100 - 20) / 100 = 0.8

amperios = 150 × 2 × 1 × 0.8 / 3
amperios = 80 A
```

✅ Resultado: deberías configurar aproximadamente **80 A**.

---

## 🚦 Tipos de resultado

La aplicación puede mostrar tres estados visuales:

| Estado | Color | Cuándo aparece |
|---|---|---|
| ✅ Correcto | Verde | El cálculo es válido y no supera los amperios máximos. |
| ⚠️ Advertencia | Amarillo | Los amperios necesarios superan el máximo permitido de 150 A. |
| ❌ Error | Rojo | Hay datos inválidos o la batería objetivo no es mayor que la actual. |

---

## 📂 Estructura del proyecto

```text
CalculadoraCargaWattson/
├── index.html    # Estructura principal de la aplicación
├── styles.css    # Estilos, diseño responsive y estados visuales
├── app.js        # Lógica de cálculo y validaciones
└── README.md     # Documentación del proyecto
```

---

## 🚀 Cómo usar la aplicación

### Opción 1: abrir directamente

1. Descarga o clona este repositorio.
2. Entra en la carpeta `CalculadoraCargaWattson`.
3. Abre el archivo `index.html` en tu navegador.

### Opción 2: usar un servidor local

Si prefieres ejecutarla desde un servidor local:

```bash
cd CalculadoraCargaWattson
python -m http.server 8000
```

Después abre en el navegador:

```text
http://localhost:8000
```

---

## 🧑‍💻 Tecnologías utilizadas

- **HTML5** para la estructura.
- **CSS3** para el diseño visual y responsive.
- **JavaScript vanilla** para la lógica, validaciones y renderizado de resultados.

---

## ✅ Validaciones incluidas

La app comprueba que:

- Los porcentajes estén entre **0 y 100**.
- El modelo de batería seleccionado tenga una capacidad válida.
- La batería objetivo sea **mayor** que la batería actual.
- Las horas disponibles sean un número válido y mayor que **0**.
- El resultado no sobrepase el límite de **150 A** sin avisar al usuario.

---

## 🔧 Posibles mejoras futuras

- 🌙 Añadir selector de tema claro/oscuro.
- 💾 Guardar el último cálculo en `localStorage`.
- 📊 Mostrar una gráfica de carga estimada.
- ⚙️ Permitir modificar el máximo de amperios desde la interfaz.
- 📱 Convertirla en PWA instalable.

---

## ⚠️ Nota

Esta calculadora ofrece una **estimación orientativa** basada en los valores definidos en el código. Para usos críticos, revisa siempre las especificaciones reales del sistema de carga, batería o equipo utilizado.

---

<div align="center">

Hecho con ⚡, 🔋 y JavaScript.

**Calculadora de Carga Wattson**

</div>