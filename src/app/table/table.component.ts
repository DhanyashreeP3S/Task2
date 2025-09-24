import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatCheckboxChange } from '@angular/material/checkbox';
import {
  MAT_BOTTOM_SHEET_DATA,
  MatBottomSheet,
  MatBottomSheetRef,
} from '@angular/material/bottom-sheet';
import { BottomSheetComponent } from './bottom-sheet/bottom-sheet.component';
import { MatPaginator } from '@angular/material/paginator';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
  checked: boolean;
  description: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {
    position: 1,
    name: 'Hydrogen',
    weight: 1.0079,
    symbol: 'H',
    checked: false,
    description:
      'Hydrogen is the lightest and most abundant element in the universe.',
  },
  {
    position: 2,
    name: 'Helium',
    weight: 4.0026,
    symbol: 'He',
    checked: false,
    description:
      'Helium is a noble gas used in balloons and as a cooling medium.',
  },
  {
    position: 3,
    name: 'Lithium',
    weight: 6.941,
    symbol: 'Li',
    checked: false,
    description:
      'Lithium is used in batteries and mood-stabilizing medications.',
  },
  {
    position: 4,
    name: 'Beryllium',
    weight: 9.0122,
    symbol: 'Be',
    checked: false,
    description: 'Beryllium is a hard, gray metal used in aerospace materials.',
  },
  {
    position: 5,
    name: 'Boron',
    weight: 10.811,
    symbol: 'B',
    checked: false,
    description:
      'Boron is a metalloid essential for plant growth and used in glassmaking.',
  },
  {
    position: 6,
    name: 'Oxygen',
    weight: 43.811,
    symbol: 'O2',
    checked: false,
    description: 'Oxygen is essential for respiration and supports combustion.',
  },
  {
    position: 7,
    name: 'calicum',
    weight: 1.0079,
    symbol: 'Ca',
    checked: false,
    description:
      'Hydrogen is the lightest and most abundant element in the universe.',
  },
  {
    position: 8,
    name: 'cobber',
    weight: 1.0079,
    symbol: 'H',
    checked: false,
    description:
      'Hydrogen is the lightest and most abundant element in the universe.',
  },
];

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
})
export class TableComponent {
  count = 0;
  displayedColumns: string[] = [
    'position',
    'name',
    'weight',
    'symbol',
    'details',
  ];
  dataSource = new MatTableDataSource(ELEMENT_DATA);
  input: any;

  constructor(
    private _liveAnnouncer: LiveAnnouncer,
    private _bottomSheet: MatBottomSheet
  ) {}

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  
  announceSortChange(sortState: any) {
    console.log(sortState);
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }

  checkChange(id: number, $event: MatCheckboxChange) {
    if ($event.checked) {
      this.count++;
    } else {
      this.count--;
    }
  }

  openBottomSheet(row: PeriodicElement): void {
    this._bottomSheet.open(BottomSheetComponent, {
      data: {
        value: [row.name],
        id: [row.position],
        message: [row.description],
      },
      disableClose: false,
    });
  }
}
