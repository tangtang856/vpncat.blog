// VPNCat.blog — Interactive 2-4 Airport Comparison Tool
(function () {
  var container = document.getElementById("compare-app");
  if (!container) return;

  var rootPrefix = document.body.getAttribute("data-root") || "";
  var data = window.VPNCAT_AIRPORTS || [];
  var selectedIds = ["breezenet", "invisible", "flycat"];

  var selectEl = document.getElementById("compare-select");
  var addBtn = document.getElementById("compare-add-btn");
  var resetBtn = document.getElementById("compare-reset-btn");
  var chipsEl = document.getElementById("compare-chips");
  var tableWrapEl = document.getElementById("compare-table-wrap");
  var msgEl = document.getElementById("compare-message");

  function getById(id) {
    for (var i = 0; i < data.length; i++) {
      if (data[i].id === id) return data[i];
    }
    return null;
  }

  function populateSelect() {
    if (!selectEl) return;
    selectEl.innerHTML = data
      .map(function (item) {
        return '<option value="' + item.id + '">' + item.name + "</option>";
      })
      .join("");
  }

  function render() {
    if (chipsEl) {
      chipsEl.innerHTML = selectedIds
        .map(function (id) {
          var item = getById(id);
          if (!item) return "";
          return (
            '<span class="chip">' +
            item.name +
            '<button type="button" data-remove="' +
            id +
            '" aria-label="移除 ' +
            item.name +
            '">×</button></span>'
          );
        })
        .join("");
    }

    if (selectedIds.length === 0) {
      if (tableWrapEl) {
        tableWrapEl.innerHTML =
          '<div style="padding:28px;text-align:center;color:#64748b;">当前未选择任何对比品牌。请从上方下拉框添加 2–4 家机场方案开始横向比较。</div>';
      }
      return;
    }

    if (selectedIds.length === 1 && msgEl) {
      msgEl.textContent = "提示：建议至少选择 2 家机场（最多 4 家）以进行有效横向对比。";
    } else if (msgEl) {
      msgEl.textContent = "已选择 " + selectedIds.length + " / 4 家方案。所有字段均读取自统一机场数据库。";
    }

    var selected = selectedIds.map(getById).filter(Boolean);

    var rows = [
      { label: "参考月付价格", fn: function (a) { return a.priceSummary; } },
      { label: "套餐流量", fn: function (a) { return a.trafficSummary; } },
      { label: "每 GB 成本", fn: function (a) { return a.costPerGB; } },
      { label: "线路架构", fn: function (a) { return a.lineType; } },
      { label: "节点地区", fn: function (a) { return a.regions.join("、"); } },
      { label: "支持协议", fn: function (a) { return a.protocols.join(" / "); } },
      { label: "设备限制", fn: function (a) { return a.deviceLimit; } },
      { label: "AI 工具支持", fn: function (a) { return a.aiSupport; } },
      { label: "流媒体支持", fn: function (a) { return a.streamingSupport; } },
      {
        label: "核心优点",
        fn: function (a) {
          return "<ul>" + a.advantages.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "注意事项 / 缺点",
        fn: function (a) {
          return "<ul>" + a.disadvantages.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "核验状态",
        fn: function (a) {
          return a.testStatus === "tested"
            ? '<span class="badge badge-green">已实测</span>'
            : a.testStatus === "official-data"
            ? '<span class="badge badge-blue">官方公开资料</span>'
            : '<span class="badge badge-warn">尚未核实</span>';
        }
      },
      {
        label: "详情与官网入口",
        fn: function (a) {
          var affBtn = a.affiliateUrl
            ? ' <a class="btn btn-sm btn-primary" href="' + a.affiliateUrl + '" target="_blank" rel="nofollow sponsored noopener">前往官网</a>'
            : "";
          return (
            '<a class="btn btn-sm btn-secondary" href="' +
            rootPrefix +
            a.reviewPath +
            '">查看评测</a> ' +
            '<a class="btn btn-sm btn-secondary" href="' +
            rootPrefix +
            a.profilePath +
            '">品牌档案</a>' +
            affBtn
          );
        }
      }
    ];

    var headHtml =
      "<thead><tr><th>对比维度</th>" +
      selected.map(function (a) { return "<th>" + a.name + "</th>"; }).join("") +
      "</tr></thead>";

    var bodyHtml =
      "<tbody>" +
      rows
        .map(function (r) {
          return (
            "<tr><th>" +
            r.label +
            "</th>" +
            selected.map(function (a) { return "<td>" + r.fn(a) + "</td>"; }).join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    if (tableWrapEl) {
      tableWrapEl.innerHTML = "<table>" + headHtml + bodyHtml + "</table>";
    }
  }

  if (addBtn && selectEl) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val) return;
      if (selectedIds.indexOf(val) !== -1) {
        if (msgEl) msgEl.textContent = "该方案已在当前对比列表中。";
        return;
      }
      if (selectedIds.length >= 4) {
        if (msgEl) msgEl.textContent = "最多支持同时对比 4 家机场，请先移除一个再添加。";
        return;
      }
      selectedIds.push(val);
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedIds = ["breezenet", "invisible", "flycat"];
      render();
    });
  }

  if (chipsEl) {
    chipsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-remove]");
      if (!btn) return;
      var id = btn.getAttribute("data-remove");
      selectedIds = selectedIds.filter(function (x) { return x !== id; });
      render();
    });
  }

  populateSelect();
  render();
})();
