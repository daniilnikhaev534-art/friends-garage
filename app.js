const SERVICES_DATA = {
  tires: [
    {
      name: "Сезонная переобувка (комплекс 4 колеса)",
      note: "Снятие, установка, бортировка, балансировка для R16, R17, R18+"
    },
    {
      name: "Балансировка колёс",
      note: "Проверка и устранение биения на станке"
    },
    {
      name: "Ремонт проколов и камер",
      note: "Жгут, латка или грибок после осмотра шины"
    },
    {
      name: "Подкачка и проверка давления",
      note: "Проверка вентилей и герметичности посадки"
    }
  ],
  maintenance: [
    {
      name: "Замена масла в двигателе и фильтра",
      note: "Плановое обслуживание по пробегу"
    },
    {
      name: "Замена воздушного и салонного фильтров",
      note: "Подбор и установка расходников"
    },
    {
      name: "Замена технических жидкостей",
      note: "Антифриз, тормозная жидкость, проверка уровней"
    },
    {
      name: "Предпоездочный осмотр автомобиля",
      note: "Проверка основных узлов, течей, состояния ремней"
    }
  ],
  chassis: [
    {
      name: "Диагностика ходовой части",
      note: "Проверка рычагов, шаровых, сайлентблоков, амортизаторов"
    },
    {
      name: "Замена тормозных колодок и дисков",
      note: "Обслуживание передней и задней оси, смазка направляющих"
    },
    {
      name: "Замена стоек стабилизатора и амортизаторов",
      note: "Устранение стуков в подвеске"
    },
    {
      name: "Мелкий слесарный ремонт",
      note: "Согласование перечня и сроков до начала работ"
    }
  ]
};

const serviceRowsEl = document.getElementById("service-rows");
const tabButtons = document.querySelectorAll(".tab-btn");
const serviceInput = document.getElementById("client-service");

function renderServices(category) {
  const items = SERVICES_DATA[category] || [];
  serviceRowsEl.innerHTML = items
    .map(
      (item) => `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>${item.note}</td>
        <td><button type="button" class="pick-btn" data-service="${item.name}">Выбрать</button></td>
      </tr>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderServices(btn.dataset.tab);
  });
});

serviceRowsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".pick-btn");
  if (!btn) return;
  serviceInput.value = btn.dataset.service;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  serviceInput.focus();
});

// Подбор шиномонтажа
let selectedRadius = "R16";
document.querySelectorAll(".radius-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".radius-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedRadius = btn.dataset.radius;
  });
});

document.getElementById("apply-wheel-btn").addEventListener("click", () => {
  const wheelType = document.getElementById("wheel-type").value;
  serviceInput.value = `Шиномонтаж (${selectedRadius}): ${wheelType}`;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  serviceInput.focus();
});

// Формирование заявки
const bookingForm = document.getElementById("booking-form");
const bookingResult = document.getElementById("booking-result");
const bookingPreview = document.getElementById("booking-preview");
const mailtoLink = document.getElementById("mailto-link");
const copyBtn = document.getElementById("copy-btn");
const copyStatus = document.getElementById("copy-status");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("client-name").value.trim();
  const phone = document.getElementById("client-phone").value.trim();
  const car = document.getElementById("client-car").value.trim();
  const service = serviceInput.value.trim();
  const agree = document.getElementById("agree-policy").checked;

  if (!name || !phone || !service || !agree) {
    copyStatus.textContent = "Заполните имя, телефон, описание работы и подтвердите согласие.";
    bookingResult.hidden = false;
    bookingPreview.textContent = "Не все обязательные поля заполнены.";
    return;
  }

  const text = [
    "Заявка в автосервис Friends Garage (Симферополь)",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Автомобиль: ${car || "не указан"}`,
    `Задача: ${service}`
  ].join("\n");

  bookingPreview.textContent = text;
  bookingResult.hidden = false;
  copyStatus.textContent = "";

  const subject = encodeURIComponent(`Запись на сервис: ${name}`);
  const body = encodeURIComponent(text);
  mailtoLink.href = `mailto:d14021991@mail.ru?subject=${subject}&body=${body}`;
});

copyBtn.addEventListener("click", async () => {
  const text = bookingPreview.textContent;
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = "Текст заявки скопирован. Можно отправить мастеру по номеру +7 (978) 199-37-99.";
  } catch {
    copyStatus.textContent = "Не удалось скопировать автоматически, выделите текст вручную.";
  }
});

// Модальные окна (политика и оферта)
document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.getElementById(trigger.dataset.modal);
    if (modal) modal.hidden = false;
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.hasAttribute("data-close")) {
      modal.hidden = true;
    }
  });
});

renderServices("tires");
