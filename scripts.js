// 1) Изменение цвета фона по нажатию кнопок
function changeBackground(color) {
    document.body.style.backgroundColor = color;
    // Дополнительно меняет цвет текста для тёмной темы
    if (color === '#1e1e1e') {
        document.body.style.color = '#ffffff';
    } else {
        document.body.style.color = '#222222';
    }
}

// 2) Показ текущей даты в pop-up
function showCurrentDate() {
    const now = new Date();
    alert("Текущая дата и время: " + now.toLocaleString());
}

// 3) Удаление всех цифр из предложения и вывод результата в новом окне
function removeDigits() {
    const input = document.getElementById('textInput');
    if (!input) {
        alert("Поле для ввода текста не найдено.");
        return;
    }
    const text = input.value;
    if (!text) {
        alert("Введите текст с цифрами.");
        return;
    }
    const result = text.replace(/\d+/g, "");
    const newWindow = window.open("", "_blank", "width=600,height=400");
    newWindow.document.write("<!DOCTYPE html><html><head><meta charset='UTF-8'><title>Результат без цифр</title></head><body>");
    newWindow.document.write("<h2>Текст без цифр:</h2>");
    newWindow.document.write("<p>" + result.replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</p>");
    newWindow.document.write("</body></html>");
    newWindow.document.close();
}

// 4) Идущие часики в заголовке 
function updateTitleClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const baseTitle = "Портрет Дориана Грея";
    document.title = baseTitle + " — " + timeString;
}

// Запускаем обновление часов при загрузке страницы
document.addEventListener("DOMContentLoaded", function () {
    updateTitleClock();
    setInterval(updateTitleClock, 1000);
});
