import java.util.*;
public class TaxiService {
    List<Taxi> taxis = new ArrayList<>();
    List<Booking> bookings = new ArrayList<>();
    List<Customer> customers = new ArrayList<>();
    public int bookingCounter = 1;

    public TaxiService(int taxiCount) {
        for (int i = 1; i <= taxiCount; i++) {
            taxis.add(new Taxi(i));
        }
    }

    void bookTaxi(int customerId, char from, char to, int pickupTime) {
        Customer customer = getOrCreateCustomer(customerId);
        Taxi taxi = findBestTaxi(from, pickupTime);

        if (taxi == null) {
            System.out.println("Booking rejected: No taxi available");
            return;
        }

        int amount = calculateAmount(from, to);
        Booking booking = new Booking(bookingCounter++, customerId, from, to, pickupTime, taxi, amount);
        taxi.addBooking(booking);
        bookings.add(booking);

        System.out.println("Taxi-" + taxi.id + " allotted to Customer-" + customerId);
    }

    public Taxi findBestTaxi(char from, int pickupTime) {
        Taxi bestTaxi = null;
        int minDistance = Integer.MAX_VALUE;

        for (Taxi t : taxis) {
            if (t.isFree(pickupTime)) {
                int dist = Math.abs(t.currentPoint - from);
                if (dist < minDistance) {
                    minDistance = dist;
                    bestTaxi = t;
                } else if (dist == minDistance && t.totalEarning < bestTaxi.totalEarning) {
                    bestTaxi = t;
                }
            }
        }
        return bestTaxi;
    }

    public int calculateAmount(char from, char to) {
        int dist = Math.abs(from - to) * 15;
        return 100 + Math.max(0, dist - 5) * 10;
    }

    public Customer getOrCreateCustomer(int id) {
        for (Customer c : customers) {
            if (c.id == id) return c;
        }
        Customer c = new Customer(id);
        customers.add(c);
        return c;
    }

    public void displayDetails() {
        for (Taxi t : taxis) {
            System.out.println("\nTaxi-" + t.id + " | Total Earnings: Rs. " + t.totalEarning);
            System.out.println("BookingID  CustomerID  From  To  PickupTime  DropTime  Amount");
            for (Booking b : t.history) {
                System.out.printf("%d\t%d\t\t%c\t%c\t%d\t\t%d\t\t%d\n", b.bookingId, b.customerId, b.from, b.to, b.pickupTime, b.dropTime, b.amount);
            }
        }
    }
}
