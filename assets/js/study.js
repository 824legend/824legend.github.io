// Values are discrete scenarios from the reports, without interpolation.
const fees = [
  [[31.90, 29.85, 32.89], [31.36, 26.68, 30.00], [29.24, 14.76, 19.09]],
  [[21.43, 22.73, 25.74], [21.10, 20.67, 23.85], [19.77, 12.77, 16.56]]
];

for (const figure of document.querySelectorAll(".experiment")) {
  const result = figure.querySelector(".chart-result");
  const controls = figure.querySelectorAll("select, input");
  function draw(labels, values, scale, highlight, note, unit = "%") {
    result.replaceChildren();
    values.forEach((n, i) => {
      const row = document.createElement("div");
      const bar = document.createElement("span");
      const value = document.createElement("b");
      bar.style.width = (100 * n / scale) + "%";
      if (highlight.includes(i)) bar.className = "accent";
      value.textContent = n.toFixed(unit === "%" ? 2 : 0) + unit;
      row.append(labels[i], bar, value);
      result.append(row);
    });
    const caption = document.createElement("p");
    caption.textContent = note;
    result.append(caption);
  }
  function update() {
    const i = controls[0].selectedIndex;
    switch (figure.dataset.chart) {
      case "fees": {
        const values = fees[i][controls[1].selectedIndex];
        const names = ["浙商三因子", "量价三因子", "双低与量价"];
        const best = values.indexOf(Math.max(...values));
        draw(names, values, 35, [best], "此情景下，" + names[best] + "的模拟年化收益率最高。未单独计入市场冲击。");
        break;
      }
      case "limits":
        draw(["涨停 · 调整前", "涨停 · 调整后", "跌停 · 调整前", "跌停 · 调整后"],
          i ? [19.38, 4.45, 26.82, 5.37] : [12.85, 3.07, 14.38, 2.46],
          30, [1, 3], "调整前 22 个交易日，调整后 24 个交易日。两组分别按当期价格边界统计。");
        break;
      case "risk": {
        const w = Number(controls[0].value) / 100;
        const equity = (w * 0.2) ** 2;
        const share = 100 * equity / (equity + ((1 - w) * 0.05) ** 2);
        figure.querySelector("output").value = controls[0].value + "%";
        draw(["股票贡献", "债券贡献"], [share, 100 - share], 100, [0], "假设股债收益不相关，年化波动率分别为 20% 和 5%。");
        break;
      }
      case "flow": {
        const filled = [600, 0, 200][i];
        draw(["原有挂单", "成交", "撤单", "剩余挂单"], [1000, filled, 600 - filled, 400], 1000, [1, 2],
          "假设没有新增挂单。最终卖一档都剩 400 手，其中实际成交 " + filled + " 手。", " 手");
      }
    }
  }
  figure.addEventListener("input", update);
  figure.querySelector("button")?.addEventListener("click", () => {
    controls[0].value = 20;
    update();
  });
  update();
}
