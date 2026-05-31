import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox ({info}) {
  const INIT_URL ="https://images.unsplash.com/photo-1666265594033-aa38b7aa29a1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const HOT_URL="https://images.unsplash.com/photo-1572246538688-3f326dca3951?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const COLD_URL="https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?q=80&w=1994&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAIN_URL="https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.jpg?s=1024x1024&w=is&k=20&c=-TpnM2BbRyugF0MiWYPnEXGFWOj-a2KqQ-z-we02R1w=";
return(
    <div className="InfoBox">
        
        <div className='cardContainer'>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity > 80 
          ? RAIN_URL
          :info.temp > 15
          ? HOT_URL
          : COLD_URL

        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {
          info.humidity > 80 
          ? <ThunderstormIcon/>
          :info.temp > 15
          ? <SunnyIcon/>
          : <AcUnitIcon/>

        }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <div>
          <p>Temprature:{info.temp}&deg;C</p>
          <p>Humidity:{info.humidity}</p>
          <p>Min Temprature:{info.tempMin}&deg;C</p>
          <p>Max Temprature:{info.tempMax}&deg;C</p>
          <p>The weather can be describe as <i>{info.weather}</i> and feels like{info.feelslike}&deg;C</p>

         </div>
        </Typography>
      </CardContent>
      
    </Card>
    </div>
    </div>
);
}