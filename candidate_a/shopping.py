
# Online Shopping System - Python
# Candidate A: Procedural Programming

products = {
    1: {"name": "Laptop", "price": 80000, "stock": 5},
    2: {"name": "Headphones", "price": 5000, "stock": 10},
    3: {"name": "Keyboard", "price": 3000, "stock": 8}
}

cart = {}
orders = []


def validate_number(value):
    return type(value) is int and value >= 0


def display_products():
    print("\nAvailable Products")
    for product_id, product in products.items():
        print(
            product_id,
            product["name"],
            "$" + str(product["price"] / 100),
            "Stock:", product["stock"]
        )


def add_to_cart(product_id, quantity):
    if product_id not in products:
        raise ValueError("Product does not exist")

    if not validate_number(quantity) or quantity == 0:
        raise ValueError("Quantity must be a positive whole number")

    if quantity > products[product_id]["stock"]:
        raise ValueError("Not enough inventory")

    cart[product_id] = cart.get(product_id, 0) + quantity


def update_cart(product_id, quantity):
    if product_id not in cart:
        raise ValueError("Product is not in cart")

    if not validate_number(quantity):
        raise ValueError("Quantity must be a whole number")

    if quantity > products[product_id]["stock"]:
        raise ValueError("Not enough inventory")

    if quantity == 0:
        del cart[product_id]
    else:
        cart[product_id] = quantity


def calculate_total():
    total = 0

    for product_id, quantity in cart.items():
        total += products[product_id]["price"] * quantity

    return total


def checkout():
    if not cart:
        raise ValueError("Shopping cart is empty")

    for product_id, quantity in cart.items():
        if quantity > products[product_id]["stock"]:
            raise ValueError("Not enough inventory")

    order = {
        "order_id": len(orders) + 1,
        "items": cart.copy(),
        "total": calculate_total()
    }

    for product_id, quantity in cart.items():
        products[product_id]["stock"] -= quantity

    orders.append(order)
    cart.clear()

    return order


if __name__ == "__main__":
    display_products()

    add_to_cart(1, 1)
    add_to_cart(2, 2)

    print("\nShopping Cart:", cart)
    print("Total: $", calculate_total() / 100)

    completed_order = checkout()

    print("\nOrder Completed!")
    print("Order ID:", completed_order["order_id"])
    print("Total Paid: $", completed_order["total"] / 100)

    display_products()
