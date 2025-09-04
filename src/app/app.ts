import { Component, ViewChild, ChangeDetectorRef, TemplateRef, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
 import { 
   IgxDataChartInteractivityModule,
   IgxPlotAreaMouseEventArgs
 } from "igniteui-angular-charts";
import { 
  IgxGeographicMapModule, 
  IgxGeographicMapComponent, 
  IgxGeographicSymbolSeriesModule,
  IgxGeographicSymbolSeriesComponent,
} from 'igniteui-angular-maps';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    IgxDataChartInteractivityModule,
    IgxGeographicMapModule,
    IgxGeographicSymbolSeriesModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit{
  public points: any[];
  public geoPoints: any;

  @ViewChild("map", { static: true })
  public map: IgxGeographicMapComponent;

  @ViewChild("template", { static: true })
  public tooltip: TemplateRef<object>;

  constructor(private ref: ChangeDetectorRef) {
    this.points = [
      { lat: 35.68212, lon: 139.76717, name:"東京駅" }, 
      { lat: 34.70268, lon: 135.49594, name:"大阪駅" }, 
      { lat: 35.17120, lon: 136.88149, name:"名古屋駅" }, 
      { lat: 33.59020, lon: 130.42066, name:"博多駅" }, 
    ];
  }

  ngAfterViewInit() {
    //東京駅へズームする
    const newRect = this.geographicFromCentered(this.points[0].lat, this.points[0].lon, .05);
    this.map.zoomToGeographic(newRect);

    //各地点を赤丸でプロットする
    const symbolSeries = new IgxGeographicSymbolSeriesComponent();
    symbolSeries.dataSource = this.points;
    symbolSeries.latitudeMemberPath = "lat";
    symbolSeries.longitudeMemberPath = "lon";
    symbolSeries.markerBrush  = "red";
    symbolSeries.markerOutline = "red";
    symbolSeries.tooltipTemplate = this.tooltip;
    this.map.series.add(symbolSeries);
  }

  geographicFromCentered(latitude: number, longitude: number, radius: number)
  {
    return {
      left:longitude - radius,
      top:latitude - radius,
      width:radius * 2,
      height:radius * 2
    };
  }

  onPlotAreaMouseOver(event: {args: IgxPlotAreaMouseEventArgs, sender: any})
  {
    var geographicPoint = this.map.getGeographicPoint(
      {
        x: event.args.plotAreaPosition.x, 
        y: event.args.plotAreaPosition.y
      });

    //geographicPoint.x ＝ マウス地点の経度
    //geographicPoint.y ＝ マウス地点の緯度
    this.geoPoints = {
      "lon": Math.floor(geographicPoint.x * 100000) /100000, 
      "lat": Math.floor(geographicPoint.y * 100000) /100000
    };
    this.ref.markForCheck();
  }
}
