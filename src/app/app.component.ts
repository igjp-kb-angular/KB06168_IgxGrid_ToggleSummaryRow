import { Component, OnInit, ViewChild } from '@angular/core';
import { IgxGridComponent } from 'igniteui-angular';

import { DATA } from "./customers";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb6168-app1';
  
  @ViewChild("grid1", { read: IgxGridComponent, static: true }) grid1: IgxGridComponent;

  public data1: any[];

  constructor() {}

  ngOnInit(): void{
    this.data1 = DATA;
  }

  toglleSummary(){
    this.grid1.columns.forEach(column => {
      column.hasSummary = !column.hasSummary;
    });
    this.grid1.reflow();
    this.grid1.markForCheck();
  }
}
