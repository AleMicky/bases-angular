import { Component, computed, signal } from "@angular/core";


interface Character {
    id: number;
    name: string;
    power: number;
}


@Component({
    templateUrl: './dragonball-page.component.html',
    imports: [
        //    NgClass
    ]
})
export class DragonballPageComponent {

    name = signal('');
    power = signal(0);

    characters = signal<Character[]>([
        {
            id: 1,
            name: 'Goku',
            power: 9001
        },
    ]);


    pawerClasse = computed(() => {
        return {
            'text-danger': true
        }
    })

    addCharacter() {
        if (!this.name() || !this.power()) return;

        const newCharacter: Character = {
            id: this.characters().length + 1,
            name: this.name(),
            power: this.power()
        }

        this.characters.update(currentCharacters => [...currentCharacters, newCharacter]);

        this.resetForm();

    }

    resetForm() {
        this.name.set('');
        this.power.set(0);
    }


}