/* MYSTER: assets/data.js 를 읽어 페이지를 그립니다. 내용 수정은 data.js 에서 하세요. */
(function () {
  "use strict";

  /* data.js 는 자주 고치는 파일이라, 브라우저 캐시를 거치지 않고 매번 새로 불러온 뒤 그립니다. */
  var loader = document.createElement("script");
  loader.src = "assets/data.js?t=" + Date.now();
  loader.onload = render;
  document.head.appendChild(loader);

  function render() {
    var D = window.MYSTER;
    if (!D) return;

    var WD = ["일", "월", "화", "수", "목", "금", "토"];
    var DAY = 864e5;

    var today = new Date();
    today.setHours(0, 0, 0, 0);

    function parse(s) {
      var p = s.split("-").map(Number);
      return new Date(p[0], p[1] - 1, p[2]);
    }
    function daysUntil(s) {
      return Math.round((parse(s) - today) / DAY);
    }
    function esc(v) {
      return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
    /* 회차: 1st, 2nd, 3rd, 4th ... 11th, 12th, 13th, 21st */
    function ordinal(n) {
      var t = n % 100, s = t >= 11 && t <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" })[n % 10] || "th";
      return n + '<span class="ord">' + s + "</span>";
    }
    function short(s) {
      var d = parse(s);
      return (d.getMonth() + 1) + "." + d.getDate();
    }
    function weekday(s) {
      return WD[parse(s).getDay()];
    }
    function long(s, withWeekday) {
      var d = parse(s);
      var out = d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일";
      return withWeekday ? out + " " + WD[d.getDay()] + "요일" : out;
    }
    function clock(t) {
      if (!t) return "";
      var p = t.split(":").map(Number);
      var h = p[0], m = p[1] || 0;
      return (h < 12 ? "오전 " : "오후 ") + (h % 12 || 12) + "시" + (m ? " " + m + "분" : "");
    }
    function iso(s, t) {
      return s + (t ? "T" + t + "+09:00" : "");
    }
    function untilText(n) {
      if (n === 0) return "오늘";
      if (n === 1) return "내일";
      return n + "일 남음";
    }
    function byDate(a, b) {
      return parse(a.date) - parse(b.date);
    }
    function $(id) {
      return document.getElementById(id);
    }
    /* 호칭: 항목의 honorific > data.js 의 honorifics > 기본 '선생님' */
    function honor(name, h) {
      return name + " " + (h || (D.honorifics || {})[name] || "선생님");
    }
    function person(x) {
      return esc(honor(x.speaker, x.honorific)) + (x.affiliation ? '<span class="aff">' + esc(x.affiliation) + "</span>" : "");
    }

    var meetings = (D.meetings || []).slice().sort(byDate);
    var upcoming = meetings.filter(function (m) { return daysUntil(m.date) >= 0; });
    var past = meetings.filter(function (m) { return daysUntil(m.date) < 0; }).reverse();

    var seminars = (D.seminars || []).slice().sort(byDate);
    var semNext = seminars.filter(function (s) { return daysUntil(s.date) >= 0; });
    var semDone = seminars.filter(function (s) { return daysUntil(s.date) < 0; }).reverse();

    /* 멀어질수록 덜 강조: 다음 모임을 1로 두고 PK 곡선의 소실기처럼 지수적으로 줄입니다 */
    var TAU = 450; // 일. 클수록 천천히 흐려집니다.
    var INK = [0x17, 0x24, 0x3a], FADE = [0x7d, 0x8a, 0xa0];
    function weight(m) {
      if (!upcoming.length) return 1;
      var d = daysUntil(m.date) - daysUntil(upcoming[0].date);
      return Math.exp(-Math.max(0, d) / TAU);
    }
    function fadeStyle(m) {
      var w = weight(m);
      var c = INK.map(function (v, i) { return Math.round(FADE[i] + (v - FADE[i]) * w); });
      return "--w:" + w.toFixed(3) + ";--c:rgb(" + c.join(",") + ")";
    }

    /* 히어로: 다음 모임 --------------------------------------- */
    (function renderNext() {
      var el = $("next");
      var m = upcoming[0];
      if (!m) {
        el.innerHTML =
          '<p class="next-kicker">다음 모임</p>' +
          '<p class="next-when">일정을 정하고 있습니다.</p>' +
          '<a class="next-link" href="#archive">지난 모임 보기</a>';
        return;
      }
      var n = daysUntil(m.date);
      el.innerHTML =
        '<p class="next-kicker">' + (n === 0 ? "오늘 모입니다" : "다음 모임까지 <strong>" + n + "일</strong>") + "</p>" +
        '<p class="next-date"><time datetime="' + iso(m.date, m.time) + '">' + short(m.date) + "</time></p>" +
        '<p class="next-when">' + long(m.date, true) + " " + clock(m.time) + "</p>" +
        '<p class="next-where">' + esc(m.venue || "장소는 정하는 중입니다") + "</p>" +
        '<a class="next-link" href="#meetings">일정 자세히 보기</a>';
    })();

    /* 히어로 아래 띠: 다가오는 세미나 ------------------------- */
    (function renderHeroSeminars() {
      var el = $("hero-seminars");
      var items = semNext.slice(0, 2);
      var list = items.length
        ? '<ul class="hs-list">' + items.map(function (s) {
            return (
              '<li class="hs-item">' +
                '<time class="hs-date" datetime="' + iso(s.date, s.time) + '">' + short(s.date) +
                  '<span class="wd">' + weekday(s.date) + "</span></time>" +
                "<div>" +
                  '<p class="hs-speaker">' + esc(honor(s.speaker, s.honorific)) +
                    (s.affiliation ? "<span>" + esc(s.affiliation) + "</span>" : "") + "</p>" +
                  (s.title ? '<p class="hs-title">' + esc(s.title) + "</p>" : "") +
                  '<p class="hs-meta"><span class="hs-dday">' + untilText(daysUntil(s.date)) + "</span>" +
                    clock(s.time) + (s.host ? ", " + esc(s.host) : "") + "</p>" +
                "</div>" +
              "</li>"
            );
          }).join("") + "</ul>"
        : '<p class="hs-empty">예정된 세미나가 없습니다. 기관에서 좋은 연자를 모신다면 소식을 올려 주세요.</p>';

      el.innerHTML =
        '<div class="wrap hs">' +
          '<p class="hs-label">기관별 세미나</p>' + list +
          '<a class="hs-more" href="#seminars">' + (items.length ? "세미나 전체 보기" : "소식 올리는 방법") + "</a>" +
        "</div>";
    })();

    /* 예정된 모임 --------------------------------------------- */
    (function renderMeetings() {
      var el = $("meet-list");
      if (!upcoming.length) {
        el.innerHTML = '<p class="empty">예정된 모임이 없습니다. 다음 일정이 정해지면 이곳에 올립니다.</p>';
        return;
      }
      var FULL = 2;
      var full = upcoming.slice(0, FULL), later = upcoming.slice(FULL);

      el.innerHTML = full.map(function (m, i) {
        var prog = m.program && m.program.length
          ? "<h3>프로그램 (안)</h3><ul class=\"talks\">" + m.program.map(function (p) {
              return "<li><span class=\"t\">" + esc(p.title) + "</span><span class=\"s\">" + person(p) +
                (p.tentative ? '<span class="tag">검토 중</span>' : "") + "</span></li>";
            }).join("") + "</ul>"
          : "<h3>프로그램</h3><p class=\"muted\">준비하고 있습니다. 발표 제안을 기다립니다.</p>";

        var where = '<p class="meet-venue">' + esc(m.venue || "장소 미정") + "</p>";
        if (m.venueNote) where += '<p class="muted">' + esc(m.venueNote) + "</p>";
        if (m.host) where += '<p class="muted">장소 제공: ' + esc(m.host) + "</p>";

        return (
          '<article class="meet' + (i === 0 ? " is-next" : "") + '" style="' + fadeStyle(m) + '">' +
            '<div class="meet-when">' +
              '<span class="no">' + ordinal(m.no) + "</span>" +
              '<time class="meet-date" datetime="' + iso(m.date, m.time) + '">' + short(m.date) +
                '<span class="wd">' + weekday(m.date) + "</span></time>" +
              '<p class="muted">' + long(m.date) + " " + clock(m.time) + "</p>" +
              '<p class="meet-dday">' + untilText(daysUntil(m.date)) + "</p>" +
            "</div>" +
            '<div class="meet-where">' + where + "</div>" +
            '<div class="meet-prog">' + prog + "</div>" +
          "</article>"
        );
      }).join("") + renderLater(later);
    })();

    function renderLater(list) {
      if (!list.length) return "";
      var years = [], byYear = {};
      list.forEach(function (m) {
        var y = parse(m.date).getFullYear();
        if (!byYear[y]) { byYear[y] = []; years.push(y); }
        byYear[y].push(m);
      });
      return (
        '<div class="later">' +
          "<div>" +
            "<h3>" + years[years.length - 1] + "년까지 미리 잡아 둔 날짜</h3>" +
            '<p class="muted">장소와 프로그램은 날짜가 가까워지면 정합니다.</p>' +
          "</div>" +
          '<div class="later-years">' + years.map(function (y) {
            return '<div class="later-year"><p class="later-y">' + y + "</p><ul>" +
              byYear[y].map(function (m) {
                return '<li style="' + fadeStyle(m) + '">' +
                  '<time class="later-date" datetime="' + iso(m.date, m.time) + '">' + short(m.date) +
                    '<span class="wd">' + weekday(m.date) + "</span></time>" +
                  '<span class="later-meta">' + ordinal(m.no) +
                    (m.time && m.time !== "16:00" ? ", " + clock(m.time) : "") +
                    (m.venue ? ", " + esc(m.venue) : "") + "</span>" +
                "</li>";
              }).join("") + "</ul></div>";
          }).join("") + "</div>" +
        "</div>"
      );
    }

    (function renderOrganizers() {
      $("organizers").innerHTML = (D.organizers || []).map(function (o) {
        return "<div><dt>" + esc(o.role) + "</dt><dd>" + esc(honor(o.name, o.honorific)) + "</dd></div>";
      }).join("");
    })();

    /* 세미나 -------------------------------------------------- */
    (function renderSeminars() {
      var el = $("seminar-list");
      var next = semNext, done = semDone;

      function row(s, isPast) {
        var n = daysUntil(s.date);
        return (
          '<li class="sem">' +
            '<div class="sem-when">' +
              '<time class="sem-date" datetime="' + iso(s.date, s.time) + '">' + short(s.date) +
                '<span class="wd">' + weekday(s.date) + "</span></time>" +
              '<p class="muted">' + long(s.date) + " " + clock(s.time) + "</p>" +
              (isPast ? "" : '<p class="sem-dday">' + untilText(n) + "</p>") +
            "</div>" +
            '<div class="sem-who">' +
              '<p class="sem-speaker">' + esc(honor(s.speaker, s.honorific)) + "</p>" +
              (s.affiliation ? '<p class="muted">' + esc(s.affiliation) + "</p>" : "") +
            "</div>" +
            '<div class="sem-what">' +
              '<p class="sem-title">' +
                (s.url ? '<a href="' + esc(s.url) + '">' : "") +
                (s.title ? esc(s.title) : '<span class="muted">제목은 추후 안내합니다</span>') +
                (s.url ? "</a>" : "") + "</p>" +
              (s.host ? '<p class="muted">주최: ' + esc(s.host) + "</p>" : "") +
              (s.venue ? '<p class="muted">장소: ' + esc(s.venue) + "</p>" : "") +
            "</div>" +
          "</li>"
        );
      }

      var html = next.length
        ? '<ul class="sems">' + next.map(function (s) { return row(s, false); }).join("") + "</ul>"
        : '<p class="empty">예정된 세미나가 없습니다. 기관에서 세미나를 연다면 소식을 올려 주세요.</p>';

      if (done.length) {
        html += '<details class="past"><summary>지난 세미나 ' + done.length + "건</summary>" +
          '<ul class="sems">' + done.map(function (s) { return row(s, true); }).join("") + "</ul></details>";
      }
      el.innerHTML = html;
    })();

    /* 지난 모임 ----------------------------------------------- */
    (function renderArchive() {
      var talks = past.reduce(function (n, m) { return n + (m.talks ? m.talks.length : 0); }, 0);
      if (past.length) {
        var first = parse(past[past.length - 1].date);
        $("archive-summary").textContent =
          first.getFullYear() + "년 " + (first.getMonth() + 1) + "월 첫 모임 이후 " +
          past.length + "번 모여 " + talks + "편의 발표를 나눴습니다.";
      }

      $("archive-list").innerHTML = past.map(function (m) {
        var talkList = m.talks && m.talks.length
          ? '<ul class="talks">' + m.talks.map(function (t) {
              return '<li><span class="t">' + esc(t.title) + '</span><span class="s">' + person(t) + "</span></li>";
            }).join("") + "</ul>"
          : '<p class="muted">발표 기록을 정리하고 있습니다.</p>';

        var media = m.images && m.images.length
          ? '<div class="arc-media">' + m.images.map(function (src, i) {
              return '<a href="' + esc(src) + '"><img src="' + esc(src) + '" alt="' + m.no + "차 모임 자료 " + (i + 1) +
                '" loading="lazy" decoding="async"></a>';
            }).join("") + "</div>"
          : "";

        var links = m.links && m.links.length
          ? '<p class="arc-links">' + m.links.map(function (l) {
              return '<a href="' + esc(l.url) + '">' + esc(l.label) + "</a>";
            }).join("") + "</p>"
          : "";

        return (
          '<li class="arc" id="m-' + m.no + '" value="' + m.no + '">' +
            '<div class="arc-head">' +
              '<span class="no">' + ordinal(m.no) + "</span>" +
              "<div>" +
                '<time class="arc-date" datetime="' + iso(m.date, m.time) + '">' + long(m.date, true) + "</time>" +
                '<p class="muted">' + esc(m.venue) + (m.online ? " + Zoom" : "") + "</p>" +
                (m.attendees ? '<p class="muted">약 ' + m.attendees + "명 참석</p>" : "") +
              "</div>" +
            "</div>" +
            '<div class="arc-body">' + talkList + media + links + "</div>" +
          "</li>"
        );
      }).join("");

      /* 타임라인: 연도 축 위에 모임 시점을 찍습니다 */
      if (!meetings.length) return;
      var y0 = parse(meetings[0].date).getFullYear();
      var y1 = parse(meetings[meetings.length - 1].date).getFullYear() + 1;
      var t0 = new Date(y0, 0, 1), span = new Date(y1, 0, 1) - t0;
      function x(d) { return Math.max(0, Math.min(100, ((d - t0) / span) * 100)).toFixed(2); }

      var html = "";
      for (var y = y0; y < y1; y++) {
        html += '<span class="tl-year" style="left:' + x(new Date(y, 0, 1)) + '%">' + y + "</span>";
      }
      html += '<span class="tl-today" style="left:' + x(today) + '%"><span>오늘</span></span>';
      html += meetings.map(function (m) {
        var isPast = daysUntil(m.date) < 0;
        var fade = isPast ? "" : ";opacity:" + (0.3 + 0.7 * weight(m)).toFixed(2);
        return '<a class="tl-dot' + (isPast ? "" : " is-future") + '" style="left:' + x(parse(m.date)) + "%" + fade + '" ' +
          'href="' + (isPast ? "#m-" + m.no : "#meetings") + '" ' +
          'aria-label="' + m.no + "차 모임, " + long(m.date) + '">' +
          '<span class="tl-no">' + m.no + "</span></a>";
      }).join("");
      $("timeline").innerHTML = html;
    })();

    /* 함께하기 ------------------------------------------------ */
    (function renderJoin() {
      $("institutions").textContent = (D.institutions || []).join(", ");

      var c = D.contact;
      var link = $("propose-link");
      if (c && c.email) {
        link.href = "mailto:" + c.email + "?subject=" + encodeURIComponent("[MYSTER] 프로그램 제안");
        link.insertAdjacentHTML("afterend",
          '<p class="way-contact">연락 총무 ' + esc(honor(c.name, c.honorific)) + '<br><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></p>");
      }

      var rows = (D.liaisons || []).map(function (l) {
        if (!l.name) {
          return '<li class="is-open"><span class="li-org">' + esc(l.org) + '</span><span class="li-name">선정 중</span><span class="li-role"></span></li>';
        }
        return '<li><span class="li-org">' + esc(l.org) + "</span>" +
          '<span class="li-name">' + esc(honor(l.name, l.honorific)) + (l.position ? " <small>" + esc(l.position) + "</small>" : "") +
          (l.dept ? '<small class="li-dept">' + esc(l.dept) + "</small>" : "") + "</span>" +
          '<span class="li-role">' + esc(l.role) + "</span></li>";
      });
      rows.push('<li class="is-open"><span class="li-org">그 밖의 기관</span><span class="li-name">자원해 주세요</span><span class="li-role"></span></li>');
      $("liaison-list").innerHTML = rows.join("");
    })();
  }
})();
