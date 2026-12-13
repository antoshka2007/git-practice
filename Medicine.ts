// Вариант 13. Класс «Лекарство» (Medicine).
// Поля: название, дозировка, срок годности.
// Методы: apply() — применить лекарство, checkExpiry() — проверить, не истёк ли срок годности.

export class Medicine {
  // Шаг 1. Скрытые поля класса: снаружи к ним можно попасть только через геттеры и сеттеры.
  private _name: string = '';
  private _dosage: number = 0;
  private _expiryDate: Date = new Date();

  // Шаг 2. Конструктор принимает три значения и прогоняет их через сеттеры,
  // чтобы все проверки жили в одном месте и не дублировались.
  constructor(name: string, dosage: number, expiryDate: Date) {
    // 2.1. Записываем название: сеттер обрежет пробелы по краям и проверит, что строка не пустая.
    this.name = name;
    // 2.2. Записываем дозировку: сеттер проверит, что это положительное конечное число.
    this.dosage = dosage;
    // 2.3. Записываем срок годности: сеттер проверит, что передана настоящая дата.
    this.expiryDate = expiryDate;
  }

  // Шаг 3. Геттер названия — отдаёт текущее значение поля.
  get name(): string {
    return this._name;
  }

  // Шаг 3. Сеттер названия — проверяет и сохраняет новое значение.
  set name(value: string) {
    // 3.1. Название не может быть пустым или состоять из одних пробелов.
    if (value.trim().length === 0) {
      throw new Error('Название лекарства не может быть пустым!');
    }

    // 3.2. Сохраняем название без лишних пробелов по краям.
    this._name = value.trim();
  }

  // Шаг 4. Геттер дозировки (в миллиграммах).
  get dosage(): number {
    return this._dosage;
  }

  // Шаг 4. Сеттер дозировки — проверяет и сохраняет новое значение.
  set dosage(value: number) {
    // 4.1. Дозировка должна быть настоящим числом (не NaN и не бесконечность) и строго больше нуля.
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error('Дозировка должна быть больше 0!');
    }

    // 4.2. Сохраняем проверенную дозировку.
    this._dosage = value;
  }

  // Шаг 5. Геттер срока годности.
  get expiryDate(): Date {
    return this._expiryDate;
  }

  // Шаг 5. Сеттер срока годности — проверяет дату и сохраняет её копию.
  set expiryDate(value: Date) {
    // 5.1. Проверяем, что пришла именно дата и что она корректная (а не «Invalid Date»).
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      throw new Error('Некорректная дата срока годности!');
    }

    // 5.2. Сохраняем копию даты, чтобы внешний код не мог поменять поле через ту же ссылку.
    this._expiryDate = new Date(value.getTime());
  }

  // Шаг 6. Метод apply() — «применить лекарство».
  // Возвращает строку-отчёт с названием и дозировкой.
  apply(): string {
    return `Лекарство «${this._name}» в дозировке ${this._dosage} мг применено`;
  }

  // Шаг 7. Метод checkExpiry() — проверяет, годно ли лекарство прямо сейчас.
  // true — срок годности ещё не истёк, false — лекарство просрочено.
  checkExpiry(): boolean {
    // 7.1. Сравниваем дату окончания срока годности с текущим моментом времени.
    return this._expiryDate.getTime() >= Date.now();
  }

  // Шаг 8. Приватный помощник: переводит дату в строку формата ДД.ММ.ГГГГ.
  private formatDate(): string {
    // 8.1. Достаём день и месяц, при необходимости добавляя ведущий ноль.
    const day = this._expiryDate.getDate();
    const month = this._expiryDate.getMonth() + 1;
    const dayText = day < 10 ? `0${day}` : `${day}`;
    const monthText = month < 10 ? `0${month}` : `${month}`;
    // 8.2. Склеиваем компоненты в привычную строку.
    return `${dayText}.${monthText}.${this._expiryDate.getFullYear()}`;
  }

  // Шаг 9. toString() собирает читаемое описание объекта из текущих полей.
  toString(): string {
    return `Лекарство «${this._name}», дозировка: ${this._dosage} мг, срок годности: ${this.formatDate()}`;
  }
}
