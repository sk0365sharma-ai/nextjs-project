import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";

export default function HallCard({ hall }) {
  return (
    <Card>
      {hall.images && hall.images[0] && <CardMedia component="img" height="140" image={hall.images[0]} alt={hall.name} />}
      <CardContent>
        <Typography variant="h6">{hall.name}</Typography>
        <Typography variant="body2">Capacity: {hall.capacity}</Typography>
        <Typography variant="body2">Price/hr: {hall.price_per_hour}</Typography>
        <Button href={`/booking?hall=${hall.id}`}>Book</Button>
      </CardContent>
    </Card>
  );
}
