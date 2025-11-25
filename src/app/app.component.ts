import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'counter_app';

  public counter: any = 0;
  increase() {
    this.counter++;
  }

  decrease() {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  reset(){
    this.counter = 0;
  }
}
