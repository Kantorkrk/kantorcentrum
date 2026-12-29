const currencies = [
    {
        code: "EUR EURO",
        flag: "🇪🇺",
        buy: 4.36, 
        sell: 4.464
    },
     {
        code: "EUR >10k EURO",
        flag: "🇪🇺",
        buy: 4.39,
        sell: 4.449
    },
    {
        code: "USD Dolar od 2009",
        flag: "🇺🇸",
        buy: 4.115,
        sell: 4.172
    },
     {
        code: "USD old",
        flag: "🇺🇸",
        buy: 4.07,
        sell: 4.148
    },
{
        code: "USD 1$,2$ ",
        flag: "🇺🇸",
        buy: 4.15,
        sell: 4.29
    },
    {
        code: "GBP Funt brytyjski",
        flag: "🇬🇧",
        buy: 5.235,
        sell: 5.327
    },
    {
        code: "CHF Frank szwajcarski",
        flag: "🇨🇭",
        buy: 4.745,
        sell: 4.819
    },
    {
        code: "AUD Dolar australijski ",
        flag: "🇦🇺",
        buy: 2.621, 
        sell: 2.719
    },
    {
        code: "CAD Dolar kanadyjski",
        flag: "🇨🇦",
        buy: 2.826,
        sell: 2.904
    },
    {
        code: "CZK Korona czeska ",
        flag: "🇨🇿",
        buy: 0.1766,
        sell: 0.1831
    },
    {
        code: "DKK Korona duńska",
        flag: "🇩🇰",
        buy: 0.531,
        sell: 0.567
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
        buy: 0.351,
        sell: 0.376
    },
    {
        code: "HUF Forint Węgry",
        flag: "🇭🇺",
        buy: 0.01167,
        sell: 0.01222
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
    buy: 1.03, 
    sell: 1.139
},
{
    code: "ALL Lek albański",
    flag: "🇦🇱",
    buy: 0.0477,
    sell: 0.0503
},
{
    code: "AMD Dram armeński",
    flag: "🇦🇲",
    buy: 0.0091,
    sell: 0.01288
},
{
    code: "ARS Peso argentyńskie",
    flag: "🇦🇷",
    buy: 0.00225,
    sell: 0.00447
},
{
    code: "AZN Manat azerski ",
    flag: "🇦🇿",
    buy: 2.19,
    sell: 2.467
},
{
    code: "BAM Marka Bośnia",
    flag: "🇧🇦",
    buy: 2.254,
    sell: 2.416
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
    buy: 9.22,
    sell: 10.4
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
    buy: 1.095,
    sell: 1.425
},
    {
    code: "BRL Real brazylijski",
    flag: "🇧🇷",
    buy: 0.721,
    sell: 0.843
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
    buy: 0.555,
    sell: 0.628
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
    buy: 0.0098,
    sell: 0.0138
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
    sell: 0.0499
},
{
    code: "DOP Peso dominikańskie",
    flag: "🇩🇴",
    buy: 0.06,
    sell: 0.0758
},
{
    code: "EGP Funt egipski",
    flag: "🇪🇬",
    buy: 0.075,
    sell: 0.098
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
    sell: 1.89
},
{
    code: "GEL Lari gruzińskie",
    flag: "🇬🇪",
    buy: 1.534,
    sell: 1.635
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
    buy: 0.48, 
    sell: 0.534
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
    sell: 1.254
},
{
    code: "INR Rupia indyjska",
    flag: "🇮🇳",
    buy: 0.0403,
    sell: 0.0449
},
{
    code: "ISK Korona islandzka",
    flag: "🇮🇸",
    buy: 0.0237,
    sell: 0.0299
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
    buy: 5.11,
    sell: 5.67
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
    sell: 0.0359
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
    buy: 0.00294,
    sell: 0.00323
},
{
    code: "KZT Tenge kazachskie ",
    flag: "🇰🇿",
    buy: 0.0084,
    sell: 0.0108
},
{
    code: "KWD Dinar kuwejcki",
    flag: "🇰🇼",
    buy: 10.45,
    sell: 12.54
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
    sell: 0.0147
},
{
    code: "MAD Dirham marokański",
    flag: "🇲🇦",
    buy: 0.415,
    sell: 0.465
},
{
    code: "MDL Lej mołdawski",
    flag: "🇲🇩",
    buy: 0.217,
    sell: 0.253
},
{
    code: "MKD Denar macedoński",
    flag: "🇲🇰",
    buy: 0.0742,
    sell: 0.0791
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
    sell: 0.243
},
{
    code: "MYR Ringgit malezyjski ",
    flag: "🇲🇾",
    buy: 0.95,
    sell: 1.066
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
    buy: 2.22,
    sell: 2.368
},
{
    code: "OMR Rial omański",
    flag: "🇴🇲",
    buy: 9.65,
    sell: 10.62
},
{
    code: "PEN Sol peruwiański ",
    flag: "🇵🇪",
    buy: 1.07,
    sell: 1.35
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
    buy: 0.00044,
    sell: 0.00075
},
{
    code: "RON Lej rumuński",
    flag: "🇷🇴",
    buy: 0.813,
    sell: 0.866
},
{
    code: "RUB Rubel rosyjski",
    flag: "🇷🇺",
    buy: 0.0431,
    sell: 0.0496
},
{
    code: "RSD Dinar serbski ",
    flag: "🇷🇸",
    buy: 0.0367,
    sell: 0.0404
},
{
    code: "QAR Rial katarski ",
    flag: "🇶🇦",
    buy: 0.98,
    sell: 1.14
},
{
    code: "SAR Rial saudyjski",
    flag: "🇸🇦",
    buy: 0.99,
    sell: 1.11
},
    {
    code: "SCR Rupia seszelska ",
    flag: "🇸🇨",
    buy: 0.275,
    sell: 0.378
},
    {
    code: "SGD",
    flag: "🇸🇬",
    buy: 3.07,
    sell: 3.27
},
{
    code: "THB",
    flag: "🇹🇭",
    buy: 0.1232,
    sell: 0.1285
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
    sell: 0.0874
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
    buy: 0.000146,
    sell: 0.000179
},
{
    code: "UAH",
    flag: "🇺🇦",
    buy: 0.0814,
    sell: 0.0893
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
