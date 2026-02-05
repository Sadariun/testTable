const tableData = [
    {
        id: 0,
        name: "Выручка, руб",
        today: "500 521",
        yesterday: "480 521",
        change: 4,
        weekDay: "4 805 121",
        subItems: [
            { name: "Наличные", value: "300 000" },
            { name: "Безналичный расчет", value: "100 000" },
            { name: "Кредитные карты", value: "100 521" },
        ],
    },
    {
        id: 1,
        name: "Средний чек, руб",
        today: "1 300",
        yesterday: "1 200",
        change: 8,
        weekDay: "1 000",
        subItems: [
            { name: "Наличные", value: "1 300" },
            { name: "Безналичный расчет", value: "1 200" },
            { name: "Кредитные карты", value: "1 000" },
        ],
    },
    {
        id: 2,
        name: "Средний гость, руб",
        today: "1 300",
        yesterday: "1 200",
        change: 8,
        weekDay: "1 000",
        subItems: [
            { name: "Наличные", value: "1 300" },
            { name: "Безналичный расчет", value: "1 200" },
            { name: "Кредитные карты", value: "1 000" },
        ],
    },
    {
        id: 3,
        name: "Удаления из чека (после оплаты), руб",
        today: "34",
        yesterday: "36",
        change: -6,
        weekDay: "34",
        subItems: [
            { name: "Наличные", value: "34" },
            { name: "Безналичный расчет", value: "36" },
            { name: "Кредитные карты", value: "32" },
        ],
    },
    {
        id: 4,
        name: "Удаления из чека (до оплаты), руб",
        today: "900",
        yesterday: "800",
        change: 13,
        weekDay: "1 100",
        subItems: [
            { name: "Наличные", value: "900" },
            { name: "Безналичный расчет", value: "800" },
            { name: "Кредитные карты", value: "1 100" },
        ],
    },
    {
        id: 5,
        name: "Количество чеков",
        today: "34",
        yesterday: "36",
        change: -6,
        weekDay: "34",
        subItems: [
            { name: "Наличные", value: "34" },
            { name: "Безналичный расчет", value: "36" },
            { name: "Кредитные карты", value: "32" },
        ],
    },
    {
        id: 6,
        name: "Количество гостей",
        today: "34",
        yesterday: "36",
        change: -6,
        weekDay: "32",
        subItems: [
            { name: "Наличные", value: "34" },
            { name: "Безналичный расчет", value: "36" },
            { name: "Кредитные карты", value: "32" },
        ],
    },
];

const tableBody = document.querySelector("#indicatorsTable tbody");
let selectedRowId = -1;
let charts = {};

tableData.forEach((item) => {
    const mainRow = document.createElement("tr");
    mainRow.className = "main-row";
    mainRow.dataset.id = item.id;

    const changeClass = item.change >= 0 ? "positive" : "negative";
    const changeSign = item.change >= 0 ? "+" : "";

    mainRow.innerHTML = `
                <td class="indicator-name">${item.name}</td>
                <td class="value">${item.today}</td>
                <td>
                    <div class="yesterday-cell">
                        <div class="yesterday-value">${item.yesterday}</div>
                        <div class="percentage-container">
                            <span class="percentage ${changeClass}">${changeSign}${item.change}%</span>
                        </div>
                    </div>
                </td>
                <td>${item.weekDay}</td>
            `;

    tableBody.appendChild(mainRow);

    const expandedRow = document.createElement("tr");
    const expandedCell = document.createElement("td");
    expandedCell.colSpan = 4;
    expandedCell.style.padding = "0";
    expandedCell.style.border = "none";

    const expandedContent = document.createElement("div");
    expandedContent.className = "expanded-content";
    expandedContent.id = `expanded-${item.id}`;

    const chartContainer = document.createElement("div");
    chartContainer.className = "chart-container";
    chartContainer.innerHTML = `
                <div class="chart-wrapper">
                    <canvas id="chart-${item.id}"></canvas>
                </div>
            `;

    expandedContent.appendChild(chartContainer);

    const subRowsContainer = document.createElement("div");
    subRowsContainer.className = "sub-rows-container";

    const subTable = document.createElement("table");
    subTable.style.width = "100%";
    subTable.style.borderCollapse = "collapse";
    subTable.style.tableLayout = "auto";

    item.subItems.forEach((subItem) => {
        const subRow = document.createElement("tr");
        subRow.className = "sub-row";

        const subToday = Math.round(
            parseInt(item.today.replace(/\s/g, "")) *
                (0.3 + Math.random() * 0.4),
        );
        const subYesterday = Math.round(
            parseInt(item.yesterday.replace(/\s/g, "")) *
                (0.3 + Math.random() * 0.4),
        );
        const subWeekDay = Math.round(
            parseInt(item.weekDay.replace(/\s/g, "")) *
                (0.3 + Math.random() * 0.4),
        );
        const subChange = Math.round(
            ((subToday - subYesterday) / subYesterday) * 100,
        );
        const subChangeClass = subChange >= 0 ? "positive" : "negative";
        const subChangeSign = subChange >= 0 ? "+" : "";

        subRow.innerHTML = `
                    <td class="sub-item-name">${subItem.name}</td>
                    <td>${subToday.toLocaleString()}</td>
                    <td>
                        <div class="yesterday-cell">
                            <div class="yesterday-value">${subYesterday.toLocaleString()}</div>
                            <div class="percentage-container">
                                <span class="percentage ${subChangeClass}">${subChangeSign}${subChange}%</span>
                            </div>
                        </div>
                    </td>
                    <td>${subWeekDay.toLocaleString()}</td>
                `;

        subTable.appendChild(subRow);
    });

    subRowsContainer.appendChild(subTable);
    expandedContent.appendChild(subRowsContainer);

    expandedCell.appendChild(expandedContent);
    expandedRow.appendChild(expandedCell);
    tableBody.appendChild(expandedRow);
});

const mainRows = document.querySelectorAll(".main-row");

mainRows.forEach((row) => {
    row.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);

        if (selectedRowId === id) {
            hideExpandedContent(id);
            this.classList.remove("selected");
            selectedRowId = -1;
            return;
        }

        if (selectedRowId !== -1) {
            hideExpandedContent(selectedRowId);
            mainRows.forEach((r) => {
                if (parseInt(r.dataset.id) === selectedRowId) {
                    r.classList.remove("selected");
                }
            });
        }

        showExpandedContent(id);
        this.classList.add("selected");
        selectedRowId = id;
    });
});

function showExpandedContent(parentId) {
    const content = document.getElementById(`expanded-${parentId}`);
    if (content) {
        content.classList.add("expanded");

        if (!charts[parentId]) {
            setTimeout(() => {
                createChart(parentId);
            }, 100);
        }

        if (window.innerWidth < 768) {
            setTimeout(() => {
                const row = document.querySelector(
                    `.main-row[data-id="${parentId}"]`,
                );
                if (row) {
                    row.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }
            }, 200);
        }
    }
}

function hideExpandedContent(parentId) {
    const content = document.getElementById(`expanded-${parentId}`);
    if (content) {
        content.classList.remove("expanded");
    }
}

function createChart(id) {
    const item = tableData.find((i) => i.id === id);
    const chartData = generateChartData(item);

    const ctx = document.getElementById(`chart-${id}`).getContext("2d");

    charts[id] = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
            datasets: [
                {
                    label: item.name,
                    data: chartData,
                    backgroundColor: "rgba(52, 152, 219, 0.1)",
                    borderColor: "rgba(52, 152, 219, 1)",
                    borderWidth: 2,
                    pointBackgroundColor: "rgba(52, 152, 219, 1)",
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    tension: 0.3,
                    fill: true,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: "top",
                    labels: {
                        font: {
                            size: 12,
                        },
                    },
                },
                tooltip: {
                    mode: "index",
                    intersect: false,
                    callbacks: {
                        label: function (context) {
                            return `${context.dataset.label}: ${context.parsed.y.toLocaleString("ru-RU")} руб`;
                        },
                    },
                },
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: "rgba(0, 0, 0, 0.05)",
                    },
                    ticks: {
                        callback: function (value) {
                            return value.toLocaleString("ru-RU");
                        },
                    },
                },
                x: {
                    grid: {
                        color: "rgba(0, 0, 0, 0.05)",
                    },
                },
            },
            interaction: {
                intersect: false,
                mode: "index",
            },
        },
    });
}

function generateChartData(item) {
    const todayValue = parseInt(item.today.replace(/\s/g, ""));
    const yesterdayValue = parseInt(item.yesterday.replace(/\s/g, ""));
    const weekDayValue = parseInt(item.weekDay.replace(/\s/g, ""));

    const data = [];
    const avgValue = (todayValue + yesterdayValue + weekDayValue) / 3;

    for (let i = 0; i < 7; i++) {
        let value;
        if (i === 0) value = yesterdayValue;
        else if (i === 6) value = todayValue;
        else if (i === 3) value = weekDayValue;
        else {
            const variation = avgValue * 0.2;
            value = avgValue + (Math.random() * variation * 2 - variation);
        }
        data.push(Math.round(value));
    }

    return data;
}

document.addEventListener("DOMContentLoaded", function () {
    if (mainRows.length > 0) {
        mainRows[0].click();
    }
});
