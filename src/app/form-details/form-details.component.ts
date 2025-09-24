import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { DialogComponent } from '../form/dialog/dialog.component';

@Component({
  selector: 'app-form-details',
  templateUrl: './form-details.component.html',
  styleUrls: ['./form-details.component.css'],
})
export class FormDetailsComponent implements OnInit {
  animal!: string;
  name!: string;


  filteredOptions!: Observable<string[]>;

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  ageFormgroup = this._formBuilder.group({
    // stepcontrol
    age: ['', Validators.required], //formcontrolname
  });

  dialogName = this._formBuilder.group({
    dialogname: ['', Validators.required],
  });

  isLinear = false;
  constructor(private _formBuilder: FormBuilder, public dialog: MatDialog) {}
  myControl = new FormControl('');
  options: string[] = ['Above>=18', 'Below<=18'];
  firstValue: string = '';
  secondValue: string = '';
  ageValue: string = '';
animalValue:string=''
  ngOnInit() {
    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map((value) => this._filter(value || ''))
    );
  }

  submit() {
    this.firstValue = this.firstFormGroup.get('firstCtrl')?.value || '';
    this.secondValue = this.secondFormGroup.get('secondCtrl')?.value || '';
    this.ageValue = this.ageFormgroup.get('age')?.value || '';
    this.animalValue=this.animal
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.options.filter((option) =>
      option.toLowerCase().includes(filterValue)
    );
  }

  openDialog(): void {

    const dialogRef = this.dialog.open(DialogComponent, {
      width: '250px',
      data: { name:  this.dialogName.get('dialogname')?.value, animal:this.animal },
    });


    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
      this.animal = result;
    });
  }
}
