import { Component, inject } from "@angular/core";
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterForm } from "../../components/dragonball/character-form/character-form";
import { DragonballService } from "../../services/dragonball.service";



@Component({
    templateUrl: './dragonball-super-page.component.html',
    imports: [CharacterList, CharacterForm],
})
export class DragonballSuperPageComponent {

    public dragonballService = inject(DragonballService);


}