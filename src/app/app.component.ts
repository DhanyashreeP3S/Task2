import { NestedTreeControl } from '@angular/cdk/tree';
import { Component } from '@angular/core';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { Router } from '@angular/router';

interface childNode {
  name: string;
  children?: childNode[];
}
interface ExampleFlatNode {
  expandable: boolean;
  name: string;
  level: number;
}
const tree_data:childNode[]=[
  {name:'Table',children:[{name:"FormDetails"}]}

]
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'AngularProject';

  constructor(private router:Router){}
 onform(){
    this.router.navigate(['/form'])
  }
}
