function getWeekday(day, month, year) {
    const days = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
    const date = new Date(year, month - 1, day);
    return days[date.getDay()];
}

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function calculateAge(birthYear, birthMonth, birthDay) {
    const today = new Date();
    let age = today.getFullYear() - birthYear;
    const monthDiff = today.getMonth() - (birthMonth - 1);
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDay)) {
        age--;
    }
    return age;
}

function printDigitalClockStyle(day, month, year) {
    const digits = {
        '0': ['***', '* *', '* *', '* *', '***'],
        '1': ['  *', '  *', '  *', '  *', '  *'],
        '2': ['***', '  *', '***', '*  ', '***'],
        '3': ['***', '  *', '***', '  *', '***'],
        '4': ['* *', '* *', '***', '  *', '  *'],
        '5': ['***', '*  ', '***', '  *', '***'],
        '6': ['***', '*  ', '***', '* *', '***'],
        '7': ['***', '  *', '  *', '  *', '  *'],
        '8': ['***', '* *', '***', '* *', '***'],
        '9': ['***', '* *', '***', '  *', '***'],
        ' ': ['   ', '   ', '   ', '   ', '   ']
    };

    const dayStr = day.toString().padStart(2, '0');
    const monthStr = month.toString().padStart(2, '0');
    const yearStr = year.toString();
    const dateStr = `${dayStr} ${monthStr} ${yearStr}`;

    let result = '';
    for (let i = 0; i < 5; i++) {
        for (let char of dateStr) {
            const pattern = digits[char] || digits[' '];
            result += pattern[i] + ' ';
        }
        result += '\n';
    }
    return result;
}

function calculate() {
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);

    if (!day || !month || !year) {
        alert('Пожалуйста, заполните все поля корректно!');
        return;
    }

    try {
        const testDate = new Date(year, month - 1, day);
        if (testDate.getMonth() !== month - 1 || testDate.getDate() !== day) {
            throw new Error('Несуществующая дата');
        }

        const weekday = getWeekday(day, month, year);
        const leapStatus = isLeapYear(year) ? 'високосный' : 'не високосный';
        const age = calculateAge(year, month, day);
        const digitalDate = printDigitalClockStyle(day, month, year);

        const resultHTML = `
            <p><strong>День недели:</strong> ${weekday}</p>
            <p><strong>Високосный год:</strong> ${year} год - ${leapStatus}</p>
            <p><strong>Возраст:</strong> ${age} полных лет</p>
            <p><strong>Дата на электронном табло:</strong></p>
            <pre class="digital-clock">${digitalDate}</pre>
        `;

        document.getElementById('result').innerHTML = resultHTML;

    } catch (error) {
        alert('Ошибка! Введите корректную дату.');
    }
}