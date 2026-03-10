import java.util.LinkedList;
import java.util.Collections;
import java.util.Scanner;

class CampusEvent {
    String name;
    String date;
    String type;

    public CampusEvent(String name, String date, String type) {
        this.name = name;
        this.date = date;
        this.type = type;
    }

    @Override
    public String toString() {
        return "[" + type + "] " + name + " on " + date;
    }
}

public class CampusTracker {
    public static void main(String[] args) {
        // Data Structure Implementation
        LinkedList<CampusEvent> events = new LinkedList<>();
        Scanner sc = new Scanner(System.in);

        System.out.println("--- KLH Campus Event Manager ---");
        
        // Simulating data entry
        events.add(new CampusEvent("Tech Surge 2026", "2026-03-20", "Technical"));
        events.add(new CampusEvent("KLH Cultural Fest", "2026-04-05", "Cultural"));
        
        System.out.println("Total Events Logged: " + events.size());
        for (CampusEvent e : events) {
            System.out.println(e);
        }
    }
}