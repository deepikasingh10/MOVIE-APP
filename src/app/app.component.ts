import { Component,HostListener } from '@angular/core';
import { WeatherData } from './models/weather.model';
import { WeatherService } from './weatherservice/weather.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor(private weatherService: WeatherService){}
  
  weatherData? :WeatherData;
  ngOnInit(): void {
    this.getWeatherData("lucknow");
  }
  
  private getWeatherData(cityName: string){
    this.weatherService.getWeatherData(cityName)
    .subscribe({
      next: (response)=>{
        this.weatherData=response;
        console.log(response);
      }
    });
  }

  title = 'HDMovies';
  navbg:any;
  @HostListener('document:scroll') scrollover(){
    console.log(document.body.scrollTop,'scrolllength#');
    
    if(document.body.scrollTop > 0 || document.documentElement.scrollTop > 0)
    {
      this.navbg = {
        'background-color':'#000000'
      }
    }else
    {
        this.navbg = {}
    }
  }
}