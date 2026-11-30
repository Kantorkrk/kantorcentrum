const currencies = [
    {
        code: "EUR EURO",
        flag: "🇪🇺",
        buy: 4.406, 
        sell: 4.499
    },
     {
        code: "EUR >10k EURO",
        flag: "🇪🇺",
        buy: 4.435,
        sell: 4.492
    },
    {
        code: "USD Dolar od 2009",
        flag: "🇺🇸",
        buy: 4.02,
        sell: 4.099
    },
     {
        code: "USD old",
        flag: "🇺🇸",
        buy: 4.005,
        sell: 4.076
    },
{
        code: "USD 1$,2$ ",
        flag: "🇺🇸",
        buy: 4.05,
        sell: 4.29
    },
    {
        code: "GBP Funt brytyjski",
        flag: "🇬🇧",
        buy: 5.24,
        sell: 5.359
    },
    {
        code: "CHF Frank szwajcarski",
        flag: "🇨🇭",
        buy: 4.82,
        sell: 4.905
    },
    {
        code: "AUD Dolar australijski ",
        flag: "🇦🇺",
        buy: 2.646, 
        sell: 2.735
    },
    {
        code: "CAD Dolar kanadyjski",
        flag: "🇨🇦",
        buy: 2.79,
        sell: 2.884
    },
    {
        code: "CZK Korona czeska ",
        flag: "🇨🇿",
        buy: 0.1771,
        sell: 0.1829
    },
    {
        code: "DKK Korona duńska",
        flag: "🇩🇰",
        buy: 0.535,
        sell: 0.575
    },
    {
        code: "NOK Korona norweska",
        flag: "🇳🇴",
        buy: 0.352,
        sell: 0.368
    },
    {
        code: "SEK Korona szwedzka ",
        flag: "🇸🇪",
        buy: 0.346,
        sell: 0.372
    },
    {
        code: "HUF Forint Węgry",
        flag: "🇭🇺",
        buy: 0.01164,
        sell: 0.01223
    },
    {
        code: "JPY Jen japoński",
        flag: "🇯🇵",
        buy: 0.0252,
        sell: 0.0266
    },
    {
    code: "AED Dirham ZEA  ",
    flag: "🇦🇪",
    buy: 1.01, 
    sell: 1.115
},
{
    code: "ALL Lek albański",
    flag: "🇦🇱",
    buy: 0.0477,
    sell: 0.0499
},
{
    code: "AMD Dram armeński",
    flag: "🇦🇲",
    buy: 0.0088,
    sell: 0.01247
},
{
    code: "ARS Peso argentyńskie",
    flag: "🇦🇷",
    buy: 0.00214,
    sell: 0.00447
},
{
    code: "AZN Manat azerski ",
    flag: "🇦🇿",
    buy: 2.17,
    sell: 2.445
},
{
    code: "BAM Marka Bośnia",
    flag: "🇧🇦",
    buy: 2.261,
    sell: 2.417
},
{
    code: "BDT Taka Bangladesz ",
    flag: "🇧🇩",
    buy: 0.0174,
    sell: 0.034
},
{
    code: "BHD Dinar Bahrajn",
    flag: "🇧🇭",
    buy: 9.1,
    sell: 10.27
},
{
    code: "BOB Boliviano ",
    flag: "🇧🇴",
    buy: 0.166,
    sell: 0.56
},
{
    code: "BYN Rubel białoruski",
    flag: "🇧🇾",
    buy: 1.067,
    sell: 1.434
},
    {
    code: "BRL Real brazylijski",
    flag: "🇧🇷",
    buy: 0.711,
    sell: 0.844
},
{
    code: "BBD",
    flag: "🇧🇧",
    buy: 1.62,
    sell: 2.35
},
{
    code: "BND",
    flag: "🇧🇳",
    buy: 2.54,
    sell: 3.27
},
{
    code: "BWP Pula bostwańska",
    flag: "🇧🇼",
    buy: 0.23,
    sell: 0.378
},
{
    code: "CNY Juan chiński",
    flag: "🇨🇳",
    buy: 0.553,
    sell: 0.613
},
{
    code: "CLP Peso chilijskie",
    flag: "🇨🇱",
    buy: 0.00382,
    sell: 0.00446
},
{
    code: "COP Peso kolumbijskie",
    flag: "🇨🇴",
    buy: 0.0095,
    sell: 0.0137
},
{
    code: "CRC Colon kostarykański",
    flag: "🇨🇷",
    buy: 0.00685,
    sell: 0.0107
},

{
    code: "CVE Escudo Cabo Verde",
    flag: "🇲🇭",
    buy: 0.036,
    sell: 0.0498
},
{
    code: "DOP Peso dominikańskie",
    flag: "🇩🇴",
    buy: 0.0585,
    sell: 0.0744
},
{
    code: "EGP Funt egipski",
    flag: "🇪🇬",
    buy: 0.073,
    sell: 0.0956
},
    {
    code: "ETB Bir etiopski ",
    flag: "🇪🇹",
    buy: 0.0155,
    sell: 0.0304
},
{
    code: "FJD dolar Fidżi",
    flag: "🇫🇯",
    buy: 1.6,
    sell: 1.87
},
{
    code: "GEL Lari gruzińskie",
    flag: "🇬🇪",
    buy: 1.505,
    sell: 1.622
},
{
    code: "GTQ Quetzal gwatemalski",
    flag: "🇬🇹",
    buy: 0.36,
    sell: 0.595
},
{
    code: "HKD Dolar hongkoński",
    flag: "🇭🇰",
    buy: 0.475, 
    sell: 0.532
},
{
    code: "IDR Rupia indonezyjska",
    flag: "🇮🇩",
    buy: 0.000219,
    sell: 0.000273
},
{
    code: "ILS Szekel izraelski",
    flag: "🇮🇱",
    buy: 1.112,
    sell: 1.255
},
{
    code: "INR Rupia indyjska",
    flag: "🇮🇳",
    buy: 0.04,
    sell: 0.0448
},
{
    code: "ISK Korona islandzka",
    flag: "🇮🇸",
    buy: 0.0237,
    sell: 0.0297
},
{
    code: "IQD Dinar iracki",
    flag: "🇮🇶",
    buy: 0.00203,
    sell: 0.00326
},
{
    code: "JOD Dinar jordański",
    flag: "🇯🇴",
    buy: 5.05,
    sell: 5.60
},
{
    code: "JMD Dolar jamajski",
    flag: "🇯🇲",
    buy: 0.0155,
    sell: 0.0296
},
{
    code: "KES Szyning kenisjki ",
    flag: "🇰🇪",
    buy: 0.027,
    sell: 0.0358
},
    {
    code: "KGS Som kirgiski",
    flag: "🇰🇬",
    buy: 0.0386,
    sell: 0.0558
},
{
    code: "KRW Won koreański ",
    flag: "🇰🇷",
    buy: 0.00292,
    sell: 0.00316
},
{
    code: "KZT Tenge kazachskie ",
    flag: "🇰🇿",
    buy: 0.0084,
    sell: 0.0107
},
{
    code: "KWD Dinar kuwejcki",
    flag: "🇰🇼",
    buy: 10.35,
    sell: 12.39
},
{
    code: "LAK Kip laotański ",
    flag: "🇱🇦",
    buy: 0.00012,
    sell: 0.000261
},
{
    code: "LKR Rupia lankijska ",
    flag: "🇱🇰",
    buy: 0.0102,
    sell: 0.0146
},
{
    code: "MAD Dirham marokański",
    flag: "🇲🇦",
    buy: 0.421,
    sell: 0.463
},
{
    code: "MDL Lej mołdawski",
    flag: "🇲🇩",
    buy: 0.217,
    sell: 0.255
},
{
    code: "MKD Denar macedoński",
    flag: "🇲🇰",
    buy: 0.0742,
    sell: 0.0792
},
{
    code: "MMK Kiat birmański ",
    flag: "🇲🇲",
    buy: 0.00106,
    sell: 0.00277
},
{
    code: "MNT Tugrik mongolski ",
    flag: "🇲🇳",
    buy: 0.00082,
    sell: 0.00118
},
{
    code: "MOP Pataca makau",
    flag: "🇲🇴",
    buy: 0.355,
    sell: 0.521
},
{
    code: "MUR Rupia maurytyjska",
    flag: "🇲🇺",
    buy: 0.076,
    sell: 0.112
},
{
    code: "MVR Rupia malediwska",
    flag: "🇲🇻",
    buy: 0.19,
    sell: 0.334
},
{
    code: "MXN Peso meksykańskie",
    flag: "🇲🇽",
    buy: 0.211,
    sell: 0.245
},
{
    code: "MYR Ringgit malezyjski ",
    flag: "🇲🇾",
    buy: 0.94,
    sell: 1.03
},
    {
    code: "NAD Dolar namibijski ",
    flag: "🇳🇦",
    buy: 0.171,
    sell: 0.277
},
{
    code: "NPR Rupia nepalska ",
    flag: "🇳🇵",
    buy: 0.02,
    sell: 0.0365
},
{
    code: "NZD Dolar nowozelandzki",
    flag: "🇳🇿",
    buy: 2.21,
    sell: 2.367
},
{
    code: "OMR Rial omański",
    flag: "🇴🇲",
    buy: 9.47,
    sell: 10.62
},
{
    code: "PEN Sol peruwiański ",
    flag: "🇵🇪",
    buy: 1.06,
    sell: 1.298
},
{
    code: "PHP Peso filipińskie",
    flag: "🇵🇭",
    buy: 0.0575,
    sell: 0.074
},
{
    code: "PYG Guarani paragwajskie ",
    flag: "🇵🇾",
    buy: 0.00041,
    sell: 0.00074
},
{
    code: "RON Lej rumuński",
    flag: "🇷🇴",
    buy: 0.812,
    sell: 0.874
},
{
    code: "RUB Rubel rosyjski",
    flag: "🇷🇺",
    buy: 0.0422,
    sell: 0.048
},
{
    code: "RSD Dinar serbski ",
    flag: "🇷🇸",
    buy: 0.0367,
    sell: 0.0407
},
{
    code: "QAR Rial katarski ",
    flag: "🇶🇦",
    buy: 0.94,
    sell: 1.067
},
{
    code: "SAR Rial saudyjski",
    flag: "🇸🇦",
    buy: 0.987,
    sell: 1.07
},
    {
    code: "SCR Rupia seszelska ",
    flag: "🇸🇨",
    buy: 0.271,
    sell: 0.369
},
    {
    code: "SGD",
    flag: "🇸🇬",
    buy: 2.98,
    sell: 3.197
},
{
    code: "THB",
    flag: "🇹🇭",
    buy: 0.1205,
    sell: 0.1257
},
{
    code: "TJS",
    flag: "🇹🇯",
    buy: 0.27,
    sell: 0.46
},
{
    code: "TND",
    flag: "🇹🇳",
    buy: 1.195,
    sell: 1.44
},
{
    code: "TRY",
    flag: "🇹🇷",
    buy: 0.0801,
    sell: 0.0877
},
{
    code: "TTD",
    flag: "🇹🇹",
    buy: 0.22,
    sell: 0.595
},
{
    code: "TWD",
    flag: "🇹🇼",
    buy: 0.112,
    sell: 0.148
},
{
    code: "TZS",
    flag: "🇹🇿",
    buy: 0.00138,
    sell: 0.00214
},
{
    code: "VND",
    flag: "🇻🇳",
    buy: 0.000144,
    sell: 0.000177
},
{
    code: "UAH",
    flag: "🇺🇦",
    buy: 0.0804,
    sell: 0.0857
},
{
    code: "UYU",
    flag: "🇺🇾",
    buy: 0.072,
    sell: 0.0112
},
{
    code: "UZS",
    flag: "🇺🇿",
    buy: 0.000267,
    sell: 0.000495
},
{
    code: "ZAR",
    flag: "🇿🇦",
    buy: 0.227,
    sell: 0.273
},
];
