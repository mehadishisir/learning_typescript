enum UserRole {
  Admin = "Admin",
  User = "User",
  Guest = "Guest",
}

const getPermissions = (role: UserRole): string => {
  switch (role) {
    case UserRole.Admin:
      return "I can manage users and settings.";

    case UserRole.User:
      return "I can view and edit my profile.";

    case UserRole.Guest:
      return "I can view content but cannot make changes.";

    default:
      return "Invalid role.";
  }
};

console.log(getPermissions(UserRole.User));
enum OrderStatus {
  Pending = "Pending",
  Processing = "Processing",
  Shipped = "Shipped",
  Delivered = "Delivered",
}

const trackOrder = (status: OrderStatus): string => {
  switch (status) {
    case OrderStatus.Pending:
      return "Your order has been placed.";

    case OrderStatus.Processing:
      return "Your order is being prepared.";

    case OrderStatus.Shipped:
      return "Your order is on the way.";

    case OrderStatus.Delivered:
      return "Your order has been delivered.";

    default:
      return "Unknown order status.";
  }
};

console.log(trackOrder(OrderStatus.Shipped));