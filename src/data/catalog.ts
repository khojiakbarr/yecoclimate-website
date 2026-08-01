import {
  perModelRow,
  uniformRow,
  type CatalogCategory,
  type SpecRow,
} from "@/data/catalog-types";

/**
 * The YECO CLIMATE product catalogue.
 *
 * Every figure is transcribed from the client's official PDF catalogues
 * ("Каталог Yeco Climate", 18 pp. and "Каталог Буферные Косвенные", 5 pp.).
 * A handful of packaging dimensions are misprinted in the source PDFs; they are
 * reproduced here exactly as printed rather than silently corrected.
 */

const HEAT_PUMP_PDF = "/catalog/yeco-climate-catalog-ru.pdf";
const TANK_PDF = "/catalog/yeco-tanks-boilers-ru.pdf";

/** Rows shared by every air-to-water heat pump table. */
function heatingRows(
  output: string[],
  input: string[],
  cop: string[],
): SpecRow[] {
  return [
    perModelRow("heatOutput", output, "kW"),
    perModelRow("powerInput", input, "kW"),
    perModelRow("cop", cop),
  ];
}

const residentialR290 = {
  id: "r290",
  nameKey: "residentialR290",
  image: "/images/hero-unit.webp",
  columns: [
    { label: "12 kW", code: "GSHVTH-12AA1" },
    { label: "16 kW", code: "GSHVTH-16AA1" },
    { label: "18 kW", code: "GSHVTH-18AA1" },
    { label: "18 kW", code: "GSHVTH-18AA1" },
    { label: "24 kW", code: "GSHVTH-24AA1" },
  ],
  specGroups: [
    {
      key: "general",
      rows: [
        perModelRow("powerSupply", [
          "220~240V~/50Hz",
          "220~240V~/50Hz",
          "220~240V~/50Hz",
          "380~415V/3N~/50Hz",
          "380~415V/3N~/50Hz",
        ]),
        uniformRow("refrigerant", "R290"),
      ],
    },
    {
      key: "heatingA7W35",
      rows: heatingRows(
        [
          "11.98 (4.39~15.45)",
          "16.20 (6.17~18.51)",
          "17.60 (6.50~22.00)",
          "17.60 (6.50~22.00)",
          "24.05 (9.63~29.13)",
        ],
        [
          "2.45 (0.89~4.06)",
          "3.38 (1.26~4.83)",
          "3.62 (1.35~5.88)",
          "3.62 (1.35~5.88)",
          "4.96 (2.00~7.82)",
        ],
        [
          "4.89 (3.85~5.20)",
          "4.79 (3.75~5.00)",
          "4.86 (3.82~5.30)",
          "4.86 (3.82~5.30)",
          "4.85 (3.86~5.30)",
        ],
      ),
    },
    {
      key: "heatingA7W55",
      rows: heatingRows(
        [
          "11.55 (3.85~13.35)",
          "15.89 (5.75~17.20)",
          "17.85 (3.82~5.30)",
          "17.85 (3.82~5.30)",
          "23.85 (8.45~25.89)",
        ],
        [
          "3.71 (1.20~5.03)",
          "5.30 (1.81~5.84)",
          "5.88 (2.15~6.85)",
          "5.88 (2.15~6.85)",
          "8.01 (2.86~9.12)",
        ],
        [
          "3.11 (2.65~3.57)",
          "3.00 (2.83~3.45)",
          "3.03 (2.64~3.57)",
          "3.03 (2.64~3.57)",
          "2.98 (2.84~3.57)",
        ],
      ),
    },
    {
      key: "coolingA35W7",
      rows: [
        perModelRow(
          "coolingOutput",
          [
            "10.00 (3.65~11.04)",
            "13.00 (4.03~13.51)",
            "15.00 (4.55~17.20)",
            "15.00 (4.55~17.20)",
            "17.00 (6.15~19.50)",
          ],
          "kW",
        ),
        perModelRow(
          "powerInput",
          [
            "3.68 (1.12~3.97)",
            "4.60 (1.45~5.03)",
            "5.52 (1.85~7.31)",
            "5.52 (1.85~7.31)",
            "6.14 (2.50~9.75)",
          ],
          "kW",
        ),
        perModelRow("eer", [
          "2.72 (1.95~3.00)",
          "2.83 (1.98~3.05)",
          "2.72 (1.96~2.98)",
          "2.72 (1.96~2.98)",
          "2.77 (2.03~3.00)",
        ]),
      ],
    },
    {
      key: "electrical",
      rows: [
        {
          key: "erpClass",
          cells: [
            { value: "A+++/A++", span: 3 },
            { value: "A+++/A+++", span: 2 },
          ],
        },
        perModelRow(
          "ratedPowerInput",
          ["5.45", "6.95", "7.5", "10.52", "12.52"],
          "kW",
        ),
        perModelRow("ratedCurrent", ["25.0", "30.5", "35.0", "17.3", "19.5"], "A"),
        uniformRow("ipClass", "IPX4"),
      ],
    },
    {
      key: "construction",
      rows: [
        perModelRow("waterFlow", ["2.6", "2.75", "3.1", "3.1", "4.2"], "m³/h"),
        {
          key: "fanCount",
          cells: [
            { value: "1", span: 3 },
            { value: "2", span: 2 },
          ],
        },
        uniformRow("fanMotorType", "DC Inverter"),
        uniformRow("compressor", "DC Inverter"),
        uniformRow("circulationPump", "Inverter type / Built-in"),
        uniformRow("waterPipeConnection", "G1", "inch"),
        perModelRow("waterPressureLoss", ["20", "55", "55", "55", "60"], "kPa"),
      ],
    },
    {
      key: "acoustics",
      rows: [
        perModelRow(
          "noise1m",
          ["46 (39-52)", "48 (39-55)", "49 (39-55)", "49 (39-55)", "52 (50-60)"],
          "dB(A)",
        ),
        perModelRow(
          "noise3m",
          ["39 (32-45)", "41 (32-48)", "47 (32-48)", "47 (32-48)", "45 (43-53)"],
          "dB(A)",
        ),
      ],
    },
    {
      key: "operating",
      rows: [
        uniformRow("maxOutletWaterTemp", "75", "°C"),
        uniformRow("opTempHeating", "-25~48", "°C"),
        uniformRow("opTempCooling", "16~45", "°C"),
      ],
    },
    {
      key: "dimensions",
      rows: [
        {
          key: "netWeight",
          unit: "kg",
          cells: [
            { value: "155-195", span: 3 },
            { value: "190-215", span: 2 },
          ],
        },
        {
          key: "grossWeight",
          unit: "kg",
          cells: [
            { value: "175-220", span: 3 },
            { value: "215-240", span: 2 },
          ],
        },
        {
          key: "netDimensions",
          unit: "mm",
          cells: [
            { value: "1270×460×955", span: 3 },
            { value: "1190×500×1515", span: 2 },
          ],
        },
        {
          key: "packedDimensions",
          unit: "mm",
          cells: [
            { value: "1300×500×1094", span: 3 },
            { value: "1220×540×1640", span: 2 },
          ],
        },
      ],
    },
  ],
};

const residentialR32 = {
  id: "r32",
  nameKey: "residentialR32",
  image: "/images/products/residential-r32.webp",
  columns: [
    { label: "12 kW", code: "GSHVTH-12BA1" },
    { label: "16 kW", code: "GSHVTH-16BA1" },
    { label: "18 kW", code: "GSHVTH-18BA1" },
    { label: "18 kW", code: "GSHVTH-18BA1" },
    { label: "24 kW", code: "GSHVTH-24BA1" },
    { label: "34 kW", code: "GSHVTH-34BA1" },
  ],
  specGroups: [
    {
      key: "general",
      rows: [
        perModelRow("powerSupply", [
          "220~240V~/50Hz",
          "220~240V~/50Hz",
          "220~240V~/50Hz",
          "380~415V/3N~/50Hz",
          "380~415V/3N~/50Hz",
          "380~415V/3N~/50Hz",
        ]),
        uniformRow("refrigerant", "R32"),
      ],
    },
    {
      key: "heatingA7W35",
      rows: heatingRows(
        [
          "12.00 (5.90~15.12)",
          "15.80 (6.37~19.11)",
          "18.21 (6.90~21.00)",
          "18.21 (6.90~21.00)",
          "24.05 (7.90~26.20)",
          "34.15 (9.17~36.80)",
        ],
        [
          "2.45 (1.15~3.61)",
          "3.43 (1.31~4.93)",
          "3.65 (1.36~5.28)",
          "3.65 (1.36~5.28)",
          "5.29 (1.78~6.45)",
          "7.59 (2.51~9.09)",
        ],
        [
          "4.90 (4.15~5.06)",
          "4.64 (4.10~5.02)",
          "4.99 (4.05~5.05)",
          "4.99 (4.05~5.05)",
          "4.55 (4.03~5.02)",
          "4.50 (4.05~5.03)",
        ],
      ),
    },
    {
      key: "heatingA7W55",
      rows: heatingRows(
        [
          "12.00 (4.90~13.15)",
          "15.70 (4.90~17.6)",
          "18.10 (6.30~19.90)",
          "18.10 (6.30~19.90)",
          "22.99 (6.90~26.10)",
          "33.50 (9.73~36.80)",
        ],
        [
          "3.96 (1.65~4.56)",
          "4.83 (1.65~5.33)",
          "5.82 (1.65~6.82)",
          "5.82 (1.65~6.82)",
          "8.04 (1.95~8.55)",
          "11.55 (2.75~12.06)",
        ],
        [
          "3.03 (2.87~3.38)",
          "3.25 (2.87~3.38)",
          "3.11 (2.91~3.34)",
          "3.11 (2.91~3.34)",
          "2.86 (3.05~3.42)",
          "2.90 (3.05~3.42)",
        ],
      ),
    },
    {
      key: "coolingA35W7",
      rows: [
        perModelRow(
          "coolingOutput",
          [
            "10.00 (4.50~11.85)",
            "13.00 (5.05~15.00)",
            "15.00 (5.50~17.50)",
            "15.00 (5.50~17.50)",
            "19.50 (5.20~21.30)",
            "28.5 (7.33~30.03)",
          ],
          "kW",
        ),
        perModelRow(
          "powerInput",
          [
            "4.00 (1.45~4.30)",
            "5.20 (1.65~5.33)",
            "6.00 (1.65~6.25)",
            "6.00 (1.65~6.25)",
            "7.80 (1.95~8.20)",
            "11.40 (2.75~11.56)",
          ],
          "kW",
        ),
        perModelRow("eer", [
          "2.50 (2.40~2.96)",
          "2.50 (2.42~2.85)",
          "2.50 (2.38~2.96)",
          "2.50 (2.38~2.96)",
          "2.50 (2.34~2.95)",
          "2.50 (2.35~2.92)",
        ]),
      ],
    },
    {
      key: "electrical",
      rows: [
        uniformRow("erpClass", "A+++/A++"),
        perModelRow(
          "ratedPowerInput",
          ["5.05", "7.12", "7.80", "7.56", "11.50", "13.10"],
          "kW",
        ),
        perModelRow(
          "ratedCurrent",
          ["22.2", "33.00", "35.00", "13.00", "18.50", "22.00"],
          "A",
        ),
        uniformRow("ipClass", "IPX4"),
      ],
    },
    {
      key: "construction",
      rows: [
        perModelRow(
          "waterFlow",
          ["2.06", "2.75", "3.10", "3.10", "4.12", "5.85"],
          "m³/h",
        ),
        {
          key: "pressureDropRated",
          unit: "kPa",
          cells: [
            { value: "32", span: 4 },
            { value: "35" },
            { value: "39" },
          ],
        },
        {
          key: "fanCount",
          cells: [
            { value: "1", span: 2 },
            { value: "2", span: 4 },
          ],
        },
        uniformRow("fanMotorType", "DC Inverter"),
        uniformRow("compressor", "Panasonic"),
        uniformRow("circulationPump", "Inverter type / Built-in"),
        uniformRow("waterPipeConnection", "G1", "inch"),
      ],
    },
    {
      key: "acoustics",
      rows: [
        perModelRow(
          "noise1m",
          [
            "45 (39-53)",
            "48 (39-54)",
            "48 (39-54)",
            "48 (39-54)",
            "52 (40-58)",
            "52 (42-62)",
          ],
          "dB(A)",
        ),
      ],
    },
    {
      key: "operating",
      rows: [
        uniformRow("maxOutletWaterTemp", "60", "°C"),
        uniformRow("opTempHeating", "-38~43", "°C"),
        uniformRow("opTempCooling", "16~48", "°C"),
      ],
    },
    {
      key: "dimensions",
      rows: [
        uniformRow("netWeight", "128", "kg"),
        uniformRow("grossWeight", "140", "kg"),
        {
          key: "netDimensions",
          unit: "mm",
          cells: [
            { value: "1170×462×855", span: 3 },
            { value: "1130×452×443", span: 2 },
            { value: "1220×452×1657" },
          ],
        },
        {
          key: "packedDimensions",
          unit: "mm",
          cells: [
            { value: "1230×540×1010", span: 3 },
            { value: "1190×540×600", span: 2 },
            { value: "1280×540×1815" },
          ],
        },
      ],
    },
  ],
};

const commercialR290 = {
  id: "r290",
  nameKey: "commercialR290",
  image: "/images/products/commercial-r290.webp",
  columns: [
    { label: "50 kW", code: "GSHVTV-50AA1" },
    { label: "75 kW", code: "GSHVTV-75AA1" },
    { label: "100 kW", code: "GSHVTV-100AA1" },
  ],
  specGroups: [
    {
      key: "general",
      rows: [uniformRow("refrigerant", "R290"), uniformRow("ipClass", "IPX4")],
    },
    {
      key: "heatingA7W35",
      rows: heatingRows(
        ["18.50~50.50", "25.00~76.0", "35.50~105.00"],
        ["3.95~14.80", "5.75~21.71", "7.95~30.43"],
        ["3.5~4.70", "3.55~4.65", "3.5~4.62"],
      ),
    },
    {
      key: "heatingA7W55",
      rows: heatingRows(
        ["10.85~40.00", "19.58~67.27", "26.85~93.45"],
        ["3.74~13.79", "6.19~26.91", "8.52~37.38"],
        ["3.02~3.52", "2.50~3.38", "2.55~3.28"],
      ),
    },
    {
      key: "coolingA35W7",
      rows: [
        perModelRow(
          "coolingOutput",
          ["10.15~28.50", "13.5~48.5", "16.20~65.50"],
          "kW",
        ),
        perModelRow(
          "powerInput",
          ["3.63~12.95", "6.91~20.90", "7.35~33.41"],
          "kW",
        ),
        perModelRow("eer", ["2.20~2.70", "2.00~2.45", "2.00~2.50"]),
      ],
    },
    {
      key: "electrical",
      rows: [
        uniformRow("erpClass", "A+++/A++"),
        perModelRow("maxPowerInput", ["19.3", "30.5", "40.5"], "kW"),
        perModelRow("maxCurrent", ["35.0", "54.5", "82.0"], "A"),
        uniformRow("electricShockClass", "I"),
      ],
    },
    {
      key: "construction",
      rows: [
        uniformRow("maxPressure", "3.2", "MPa"),
        {
          key: "compressorCount",
          cells: [{ value: "1" }, { value: "2", span: 2 }],
        },
        {
          key: "fanMotorCount",
          cells: [{ value: "1" }, { value: "2", span: 2 }],
        },
        uniformRow("fanMotorType", "DC"),
        uniformRow("expansionValve", "EEV / Sanhua"),
        uniformRow("airflowDirection", "vertical"),
        perModelRow("waterFlow", ["6.0", "9.0", "12.5"], "m³/h"),
        perModelRow("waterPressureLoss", ["65", "75", "76"], "kPa"),
        {
          key: "waterConnection",
          cells: [{ value: "G3/2" }, { value: "Flange DN80", span: 2 }],
        },
      ],
    },
    {
      key: "acoustics",
      rows: [
        {
          key: "noise",
          unit: "dB(A)",
          cells: [{ value: "55 (39-55)" }, { value: "62 (54-72)", span: 2 }],
        },
      ],
    },
    {
      key: "operating",
      rows: [uniformRow("opTemp", "-25~46", "°C")],
    },
    {
      key: "dimensions",
      rows: [
        perModelRow("netWeight", ["450", "780", "900"], "kg"),
        {
          key: "netDimensions",
          unit: "mm",
          cells: [
            { value: "1100×1100×2150" },
            { value: "2200×1100×2255", span: 2 },
          ],
        },
        {
          key: "packedDimensions",
          unit: "mm",
          cells: [
            { value: "1144×1144×2250" },
            { value: "2260×1160×2385", span: 2 },
          ],
        },
      ],
    },
  ],
};

const commercialR32 = {
  id: "r32",
  nameKey: "commercialR32",
  image: "/images/products/commercial-r32.webp",
  columns: [
    { label: "50 kW", code: "GSHVTV-50BA1" },
    { label: "100 kW", code: "GSHVTV-100BA1" },
    { label: "210 kW", code: "GSHVTV-210BA1" },
  ],
  specGroups: [
    {
      key: "general",
      rows: [
        uniformRow("powerSupply", "380V-415/3N/50Hz"),
        uniformRow("refrigerant", "R32"),
        uniformRow("ipClass", "IPX4"),
      ],
    },
    {
      key: "heatingA7W35",
      rows: heatingRows(
        ["46.0 (13.9~52.8)", "92.0 (28.5~107.8)", "176.0 (49.7~213.0)"],
        ["11.1 (3.0~15.2)", "22.2 (5.9~30.3)", "42.33 (11.1~60.0)"],
        ["4.14 (3.50~4.75)", "4.15 (3.52~4.80)", "4.16 (3.55~4.82)"],
      ),
    },
    {
      key: "heatingA7W55",
      rows: heatingRows(
        ["43.3 (13.5~49.5)", "86.5 (27.9~102.3)", "172.0 (48.6~202.0)"],
        ["16.5 (4.3~19.5)", "32.8 (9.0~40.1)", "64.89 (17.1~79.2)"],
        ["2.63 (2.53~3.12)", "2.64 (2.53~3.12)", "2.65 (2.55~3.12)"],
      ),
    },
    {
      key: "heatingA12W55",
      rows: heatingRows(
        ["34.0 (10.3~35.3)", "68.0 (21.3~72.1)", "136.8 (36.3~141.0)"],
        ["19.6 (4.9~20.7)", "38.8 (9.9~42.4)", "79.4 (18.1~82.0)"],
        ["1.73 (1.70~2.20)", "1.75 (1.70~2.20)", "1.72 (1.65~2.15)"],
      ),
    },
    {
      key: "coolingA35W7",
      rows: [
        perModelRow(
          "coolingOutput",
          ["28.0 (12.2~30.6)", "56 (25.2~62.5)", "106.0 (39.4~135.2)"],
          "kW",
        ),
        perModelRow(
          "powerInput",
          ["12.1 (5.1~17.2)", "27.0 (10.7~31.1)", "46.1 (18.7~73.1)"],
          "kW",
        ),
      ],
    },
    {
      key: "electrical",
      rows: [
        perModelRow("maxPowerInput", ["22.0", "43.0", "82.0"], "kW"),
        perModelRow("maxCurrent", ["43.5", "85.0", "160.0"], "A"),
      ],
    },
    {
      key: "construction",
      rows: [
        {
          key: "compressorCount",
          cells: [{ value: "1" }, { value: "2", span: 2 }],
        },
        uniformRow("expansionValve", "EEV"),
        uniformRow("airflowDirection", "vertical"),
        perModelRow("waterFlow", ["8.0", "16.0", "30.0"], "m³/h"),
        perModelRow("waterPressureLoss", ["70", "73", "76"], "kPa"),
        perModelRow("waterConnection", ["G1-1/2", "DN 65", "DN 65"]),
      ],
    },
    {
      key: "acoustics",
      rows: [perModelRow("noise", ["≤65", "≤68", "≤76"], "dB(A)")],
    },
    {
      key: "operating",
      rows: [uniformRow("opTemp", "-35~46", "°C")],
    },
    {
      key: "dimensions",
      rows: [
        perModelRow("netWeight", ["450", "780", "1250"], "kg"),
        perModelRow(
          "netDimensions",
          ["1100×1100×2150", "2000×1110×2250", "2400×1160×2450"],
          "mm",
        ),
      ],
    },
  ],
};

const waterHeaterSeries = {
  id: "r290-dhw",
  nameKey: "waterHeaterR290",
  image: "/images/products/water-heater.webp",
  columns: [
    { label: "210 L", code: "GHWVSH-210AA1" },
    { label: "320 L", code: "GHWVSH-320AA1" },
  ],
  specGroups: [
    {
      key: "general",
      rows: [
        uniformRow("powerSupply", "220-240V/50Hz/60Hz"),
        uniformRow("refrigerant", "R290"),
        perModelRow("tankVolume", ["210", "320"], "L"),
      ],
    },
    {
      key: "performance",
      rows: [
        uniformRow("heatOutput", "3", "kW"),
        uniformRow("ratedPowerInput", "0.577", "kW"),
        uniformRow("cop", "5.2"),
        uniformRow("maxPowerInput", "3.1", "kW"),
        uniformRow("maxCurrent", "16", "A"),
      ],
    },
    {
      key: "construction",
      rows: [
        uniformRow("heatExchanger", "microchannel"),
        uniformRow("defrostMethod", "fourWayValve"),
        uniformRow("waterproofClass", "IPX4"),
        uniformRow("maxTankPressure", "0.85", "MPa"),
        uniformRow("outerCase", "metal"),
        uniformRow("expansionValve", "electronic"),
        uniformRow("airFlow", "1000", "m³/h"),
        uniformRow("airOutlet", "horizontal"),
        uniformRow("ductDiameter", "nonDucted"),
        uniformRow("electricHeaterPower", "1.6", "kW"),
        uniformRow("electricHeaterCurrent", "7.1", "A"),
        uniformRow("waterPipeDiameter", "G3/4", "inch"),
      ],
    },
    {
      key: "operating",
      rows: [
        uniformRow("defaultWaterTemp", "60", "°C"),
        uniformRow("maxWaterTemp", "75", "°C"),
        uniformRow("ambientTemp", "-7~46", "°C"),
        uniformRow("noise", "43", "dB(A)"),
      ],
    },
    {
      key: "dimensions",
      rows: [
        perModelRow("netWeight", ["116", "146"], "kg"),
        perModelRow("grossWeight", ["126", "166"], "kg"),
        perModelRow("netDimensions", ["650×650×1650", "650×650×2090"], "mm"),
        perModelRow("packedDimensions", ["720×720×1785", "720×720×2225"], "mm"),
        uniformRow("loadingQty", "21/45"),
      ],
    },
  ],
};

const bufferTankSeries = {
  id: "buffer",
  nameKey: "bufferTanks",
  image: "/images/products/buffer-tanks.webp",
  columns: [
    { label: "60 L", code: "60" },
    { label: "100 L", code: "100" },
    { label: "150 L", code: "150" },
    { label: "200 L", code: "200" },
    { label: "250 L", code: "250" },
    { label: "300 L", code: "300" },
    { label: "400 L", code: "400" },
    { label: "500 L", code: "500" },
  ],
  specGroups: [
    {
      key: "materials",
      rows: [
        uniformRow("innerTankMaterial", "SUS304"),
        uniformRow("outerCaseMaterial", "galvanizedPainted"),
        uniformRow("insulation", "hcfcFreeFoam"),
        perModelRow(
          "insulationThickness",
          ["50", "50", "50", "50", "45", "45", "50", "50"],
          "mm",
        ),
      ],
    },
    {
      key: "connections",
      rows: [
        uniformRow("maxWorkingPressure", "8", "bar"),
        uniformRow("circulationIO", 'G1" | G5/4" | G6/4" | G2"'),
        uniformRow("electricHeater", "3", "kW"),
        uniformRow("thermostat", "optional"),
      ],
    },
    {
      key: "dimensions",
      rows: [
        perModelRow(
          "productSize",
          [
            "Ø470×705",
            "Ø470×1085",
            "Ø470×1525",
            "Ø520×1575",
            "Ø560×1605",
            "Ø560×1885",
            "Ø700×1605",
            "Ø700×1845",
          ],
          "mm",
        ),
        perModelRow(
          "packageSize",
          [
            "550×550×740",
            "550×550×112",
            "550×550×1550",
            "605×605×1610",
            "645×645×1670",
            "645×645×1950",
            "790×790×169",
            "790×790×1950",
          ],
          "mm",
        ),
      ],
    },
  ],
};

/** Shared spec groups for the two single/double-coil indirect boiler series. */
function boilerGroups(productSizes: string[], packageSizes: string[]) {
  return [
    {
      key: "materials",
      rows: [
        uniformRow("innerTankMaterial", "duplex2205"),
        uniformRow("outerCaseMaterial", "galvanizedPainted"),
        uniformRow("insulation", "hcfcFreeFoam"),
        perModelRow(
          "insulationThickness",
          ["50", "50", "45", "45", "50", "50", "50", "50"],
          "mm",
        ),
        uniformRow("coilMaterial", "SUS304 / 316L"),
        uniformRow("coilType", "smoothOrCorrugated"),
      ],
    },
    {
      key: "connections",
      rows: [
        uniformRow("maxWorkingPressure", "8", "bar"),
        uniformRow("coldInletHotOutlet", 'G3/4" | G1" | G5/4" | G6/4"'),
        uniformRow("circulationIO", 'G3/4" | G1" | G5/4"'),
        uniformRow("electricHeater", "3", "kW"),
        uniformRow("thermostat", "optional"),
      ],
    },
    {
      key: "dimensions",
      rows: [
        perModelRow("productSize", productSizes, "mm"),
        perModelRow("packageSize", packageSizes, "mm"),
      ],
    },
  ];
}

const BOILER_COLUMNS = [
  { label: "150 L", code: "150" },
  { label: "200 L", code: "200" },
  { label: "250 L", code: "250" },
  { label: "300 L", code: "300" },
  { label: "400 L", code: "400" },
  { label: "500 L", code: "500" },
  { label: "800 L", code: "800" },
  { label: "1000 L", code: "1000" },
];

const BOILER_PRODUCT_SIZES = [
  "Ø470×1525",
  "Ø520×1575",
  "Ø560×1605",
  "Ø560×1885",
  "Ø700×1605",
  "Ø700×1845",
  "Ø900×1705",
  "Ø900×2070",
];

const BOILER_PACKAGE_SIZES = [
  "550×550×1550",
  "605×605×1610",
  "645×645×1670",
  "645×645×1950",
  "790×790×1690",
  "90×790×1950",
  "1000×1000×1860",
  "1000×1000×2280",
];

const boilerSingleCoil = {
  id: "single-coil",
  nameKey: "boilerSingleCoil",
  image: "/images/products/boiler-1hx.webp",
  columns: BOILER_COLUMNS,
  specGroups: boilerGroups(BOILER_PRODUCT_SIZES, BOILER_PACKAGE_SIZES),
};

const boilerDoubleCoil = {
  id: "double-coil",
  nameKey: "boilerDoubleCoil",
  image: "/images/products/boiler-2hx.webp",
  columns: BOILER_COLUMNS,
  specGroups: boilerGroups(BOILER_PRODUCT_SIZES, BOILER_PACKAGE_SIZES),
};

const boilerCombined = {
  id: "combined",
  nameKey: "boilerCombined",
  image: "/images/products/boiler-2in1.webp",
  columns: [
    { label: "120+60 L", code: "120L+60L" },
    { label: "180+60 L", code: "180L+60L" },
    { label: "200+80 L", code: "200L+80L" },
    { label: "260+120 L", code: "260L+120L" },
    { label: "330+120 L", code: "330L+120L" },
  ],
  specGroups: [
    {
      key: "materials",
      rows: [
        uniformRow("innerTankMaterial", "duplex2205"),
        uniformRow("outerCaseMaterial", "galvanizedPainted"),
        uniformRow("insulation", "hcfcFreeFoam"),
        perModelRow("insulationThickness", ["50", "45", "45", "50", "50"], "mm"),
        uniformRow("coilMaterial", "SUS304 / 316L"),
        uniformRow("coilType", "smoothOrCorrugated"),
      ],
    },
    {
      key: "connections",
      rows: [
        uniformRow("maxWorkingPressure", "8", "bar"),
        uniformRow("coldInletHotOutlet", 'G3/4" | G1" | G5/4" | G6/4"'),
        uniformRow("coilCirculationIO", 'G3/4" | G1" | G5/4"'),
        uniformRow("circulationIO", 'G1" | G5/4" | G6/4" | G2"'),
        uniformRow("electricHeater", "3", "kW"),
        uniformRow("thermostat", "optional"),
      ],
    },
    {
      key: "dimensions",
      rows: [
        perModelRow(
          "productSize",
          ["Ø520×1575", "Ø560×1595", "Ø560×1845", "Ø700×1595", "Ø700×1875"],
          "mm",
        ),
        perModelRow(
          "packageSize",
          [
            "605×605×1610",
            "645×645×1670",
            "645×645×195",
            "790×790×1690",
            "790×790×1950",
          ],
          "mm",
        ),
      ],
    },
  ],
};

export const CATALOG: CatalogCategory[] = [
  {
    slug: "residential-heat-pumps",
    // The render lifted from the PDF has the left-hand unit sliced off at the
    // canvas edge; the hero render shows the same pair whole.
    image: "/images/hero-unit.webp",
    pdf: HEAT_PUMP_PDF,
    highlights: [
      { key: "ecoRefrigerant", icon: "leaf" },
      { key: "inverterSaving", icon: "bolt" },
      { key: "quiet", icon: "sound" },
      { key: "lowTemp", icon: "temperature" },
    ],
    series: [residentialR290, residentialR32],
  },
  {
    slug: "commercial-heat-pumps",
    image: "/images/products/commercial-r290.webp",
    pdf: HEAT_PUMP_PDF,
    highlights: [
      { key: "highCapacity", icon: "bolt" },
      { key: "cascade", icon: "shield" },
      { key: "highTemp", icon: "temperature" },
      { key: "ecoRefrigerant", icon: "leaf" },
    ],
    series: [commercialR290, commercialR32],
  },
  {
    slug: "water-heaters",
    image: "/images/products/water-heater.webp",
    pdf: HEAT_PUMP_PDF,
    highlights: [
      { key: "cop52", icon: "bolt" },
      { key: "sterilization", icon: "shield" },
      { key: "enamelTank", icon: "droplet" },
      { key: "quiet43", icon: "sound" },
    ],
    series: [waterHeaterSeries],
  },
  {
    slug: "buffer-tanks",
    image: "/images/products/buffer-tanks.webp",
    pdf: TANK_PDF,
    highlights: [
      { key: "stainless", icon: "shield" },
      { key: "fewerCycles", icon: "bolt" },
      { key: "autoAirVent", icon: "droplet" },
      { key: "insulated", icon: "temperature" },
    ],
    series: [bufferTankSeries],
  },
  {
    slug: "indirect-boilers",
    image: "/images/products/boiler-2in1.webp",
    pdf: TANK_PDF,
    highlights: [
      { key: "duplexTank", icon: "shield" },
      { key: "multiSource", icon: "bolt" },
      { key: "stableDhw", icon: "droplet" },
      { key: "spaceSaving", icon: "temperature" },
    ],
    series: [boilerSingleCoil, boilerDoubleCoil, boilerCombined],
  },
];

export const CATEGORY_SLUGS = CATALOG.map((category) => category.slug);

/**
 * Looks up a catalogue category by its URL slug.
 *
 * @returns The category, or `undefined` when the slug is unknown.
 */
export function getCategory(slug: string): CatalogCategory | undefined {
  return CATALOG.find((category) => category.slug === slug);
}
