import { CommonModule, DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
    selector: 'app-time-picker-dialog',
    imports: [DatePipe, CommonModule],
    templateUrl: './time-picker-dialog.component.html',
    styleUrl: './time-picker-dialog.component.scss'
})
export class TimePickerDialogComponent {

  currentYear!: number;
  currentMonth!: number;

  dayNames = ['Lu', 'Ma', 'Mi', 'Jo', 'Vi', 'Sa', 'Du'];
  monthNames = [
    'Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie',
    'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie'
  ];

  calendarDays: { date: Date; inCurrentMonth: boolean }[] = [];

  ngOnInit() {
    const today = new Date();
    this.currentYear = today.getFullYear();
    this.currentMonth = today.getMonth();

    this.generateCalendar(this.currentYear, this.currentMonth);
  }

  generateCalendar(year: number, month: number) {
    this.calendarDays = []; // resetăm array-ul

    // 1. Luăm data 1 a lunii
    const firstDayOfMonth = new Date(year, month, 1);
    // 2. Aflăm ce zi a săptămânii este (0 = Duminică, 1 = Luni, etc.)
    //   dar vrem ca săptămâna să înceapă Luni, deci calculăm un offset
    let startDay = firstDayOfMonth.getDay();
    if (startDay === 0) { 
      startDay = 7; 
    } 
    // ex. dacă e Luni, startDay = 1; Marți = 2, ... Duminică = 7

    // 3. Câte zile are luna curentă
    const daysInMonth = new Date(year, month + 1, 0).getDate(); 
    // ex. 31, 30, 28, etc.

    // 4. Câte zile are luna anterioară
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // 5. Calculăm câte zile afișăm din luna anterioară (pentru a umple grid-ul
    //    de la Luni până la prima zi a lunii)
    const daysFromPrev = startDay - 1; // ex. dacă e Miercuri, startDay=3 => daysFromPrev=2

    // 6. Începem cu ultima parte a lunii anterioare
    for (let i = daysFromPrev; i > 0; i--) {
      const date = new Date(year, month - 1, daysInPrevMonth - i + 1);
      this.calendarDays.push({
        date,
        inCurrentMonth: false
      });
    }

    // 7. Afișăm zilele lunii curente
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      this.calendarDays.push({
        date,
        inCurrentMonth: true
      });
    }

    // 8. Completăm cu primele zile din luna următoare (dacă e cazul)
    // Avem 7 col x 6 rânduri => 42 celule max. => deci completăm până la 42
    const totalCells = 42; // 6 săptămâni x 7 zile
    if (this.calendarDays.length < totalCells) {
      const extra = totalCells - this.calendarDays.length;
      for (let i = 1; i <= extra; i++) {
        const date = new Date(year, month + 1, i);
        this.calendarDays.push({
          date,
          inCurrentMonth: false
        });
      }
    }
  }

  // Navigare lună anterioară
  prevMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.generateCalendar(this.currentYear, this.currentMonth);
  }

  // Navigare lună următoare
  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.generateCalendar(this.currentYear, this.currentMonth);
  }

  selectDate(day: { date: Date; inCurrentMonth: boolean }) {
    // Aici poți face ce dorești cu data selectată
    console.log('Data selectată:', day);
  }

}
