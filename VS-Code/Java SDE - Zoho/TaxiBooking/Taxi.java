import java.util.*;

class Taxi implements Runnable {
    int id;
    char currentPoint = 'A';
    int freeAt = 0;
    int totalEarning = 0;
    List<Booking> history = new ArrayList<>();
    volatile boolean isBusy = false;

    public Taxi(int id) {
        this.id = id;
    }

    public void book(Booking b) {
        addBooking(b);
        Thread t = new Thread(this);
        t.start();
    }

    @Override
    public void run() {
        try {
            int tripDuration = history.get(history.size() - 1).dropTime - history.get(history.size() - 1).pickupTime;
            isBusy = true;
            System.out.println("Taxi-" + id + " is on trip for " + tripDuration + " hour(s)");
            Thread.sleep(6 * 60 * 1000); // Caluculate the sleep function using formula But now for 6 minutes temporaryly    
            isBusy = false;
            System.out.println("Taxi-" + id + " has completed trip and is now free.");
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }

    public boolean isFree(int pickupTime) {
        return !isBusy && pickupTime >= freeAt;
    }

    public synchronized void addBooking(Booking b) {
        history.add(b);
        totalEarning += b.amount;
        freeAt = b.dropTime;
        currentPoint = b.to;
    }
}
