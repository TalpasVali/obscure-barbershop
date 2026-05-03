import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {} from '@angular/common/http';
import { LoaderComponent } from './components/loader/loader.component';
import { CommonModule } from '@angular/common';
import { SpinnerService } from './components/loader/spinner.service';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, LoaderComponent, CommonModule],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
})
export class AppComponent {
  isLoading = false;
  title = 'obscure-frontend';

  constructor(private spinner: SpinnerService) {
    this.spinner.loadingState$.subscribe((loading) => {
      this.isLoading = loading;
    })
   }
}
