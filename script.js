//Находим все нужные элементы на странице
const displayEl = document.getElementById('displayWindow');
const plusBtn = document.getElementById('plusBtn');
const minusBtn = document.getElementById('minusBtn');
const messageEl = document.getElementById('messageWindow');

//Переменная для значения счетчика
let value = 0;

//Функция, которая обновляет внешний вид счетчика
function updateDisplay() 
{
    //текущее значение в окне
    displayEl.textContent = value;
    
    //Меняем цвет фона в зависимости от значения
    if (value > 0) 
	{
        displayEl.style.backgroundColor = 'yellow';
        displayEl.style.color = 'black';
    } else if (value < 0) 
	{
        displayEl.style.backgroundColor = 'green';
        displayEl.style.color = 'white';
    } else 
	{
        displayEl.style.backgroundColor = 'red';
        displayEl.style.color = 'white';
    }
    
    //Проверяем, нужно ли заблокировать кнопки
    if (value >= 10) 
	{
        plusBtn.disabled = true;
    } else 
	{
        plusBtn.disabled = false;
    }
    
    if (value <= -10) 
	{
        minusBtn.disabled = true;
    } else 
	{
        minusBtn.disabled = false;
    }
    
    //Проверяем, нужно ли показать сообщение об экстремальном значении
    if (value === 10 || value === -10) 
	{
        messageEl.textContent = "ВНИМАНИЕ: вы достигли экстремального значения!";
    } else 
	{
        messageEl.textContent = "";
    }
}

//Обработчики событий

// Обработчик для кнопки плюс
plusBtn.addEventListener('click', function() 
{
    if (value < 10) 
	{
        value = value + 1;
    }
    updateDisplay();
});

//Обработчик для кнопки минус
minusBtn.addEventListener('click', function() 
{
    if (value > -10) 
	{
        value = value - 1;
    }
    updateDisplay();
});

//Установить начальные настройки
updateDisplay();