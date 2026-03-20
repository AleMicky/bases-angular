import { Component, signal } from "@angular/core";


@Component({
    templateUrl: './counter-page.component.html',
    styles: `
        button {
            margin: 5px;
            padding: 5px 10px;
            width: 75px;
        }
    `
})
export class CounterPageComponent {
    counter = 10;

    counterSignal = signal(10);

    increasBy(value: number) {
        this.counter += value;
        this.counterSignal.update(current => current + value);
    }

    resetCounter() {
        this.counter = 10;
        this.counterSignal.set(0);
    }
}