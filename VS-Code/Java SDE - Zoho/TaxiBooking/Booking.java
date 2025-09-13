public class Booking {
    public int bookingId, customerId;
    public char from, to;
    public int pickupTime, dropTime, amount;
    public Taxi taxi;

    Booking(int id, int custId, char from, char to, int pickupTime, Taxi taxi, int amount) {
        this.bookingId = id;
        this.customerId = custId;
        this.from = from;
        this.to = to;
        this.pickupTime = pickupTime;
        this.taxi = taxi;
        this.amount = amount;
        this.dropTime = pickupTime + Math.abs(from - to);
    }
}
