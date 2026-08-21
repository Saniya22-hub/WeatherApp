import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
export default function InfoBox({info}){
    const IMG_URL = "https://images.unsplash.com/photo-1706178182179-c008245a1255?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(
    <div className='InfoBox'>
    <div className='card'>
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={IMG_URL}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}component="div">
            
          <div>Temp = {info.temp}&deg;C</div>
          <div>TempMin = {info.tempMin}&deg;C</div>
          <div>TempMax = {info.tempMax}&deg;C</div>
          <div>Humidity= {info.humidity}</div>
          <p>Weather can be describe as <i>{info.weather}</i> and feels like {info.feelsLike}</p>

        </Typography>
      </CardContent>
    </Card>
    </div>
    </div>
    );
}