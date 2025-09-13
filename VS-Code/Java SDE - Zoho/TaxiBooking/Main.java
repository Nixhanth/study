import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        TaxiService service = new TaxiService(4);
        Scanner sc = new Scanner(System.in);

        while (true) {
            System.out.println("\n===== Taxi Booking System =====");
            System.out.println("1. Book a Taxi");
            System.out.println("2. Display Taxi Details");
            System.out.println("3. Exit");
            System.out.print("Choose an option: ");

            int choice = sc.nextInt();

            switch (choice) {
                case 1:
                    System.out.print("Enter Customer ID: ");
                    int customerId = sc.nextInt();

                    System.out.print("Enter Pickup Point (A-F): ");
                    char pickupPoint = sc.next().toUpperCase().charAt(0);

                    System.out.print("Enter Drop Point (A-F): ");
                    char dropPoint = sc.next().toUpperCase().charAt(0);

                    System.out.print("Enter Pickup Time (0-23): ");
                    int pickupTime = sc.nextInt();

                    service.bookTaxi(customerId, pickupPoint, dropPoint, pickupTime);
                    break;

                case 2:
                    service.displayDetails();
                    break;

                case 3:
                    System.out.println("Exiting...");
                    return;

                default:
                    System.out.println("Invalid choice.");
            }
        }
    }
}
