from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List

from . import models, database

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="FeastFlow API")

# Dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Pydantic models for responses
class OrderItemResponse(BaseModel):
    id: int
    item_name: str
    quantity: int
    price: float

    class Config:
        from_attributes = True

class OrderResponse(BaseModel):
    id: int
    restaurant_id: int
    customer_name: str
    total_price: float
    status: str
    items: List[OrderItemResponse] = []

    class Config:
        from_attributes = True

class StatusUpdate(BaseModel):
    status: str

@app.on_event("startup")
def seed_data():
    db = database.SessionLocal()
    if db.query(models.Order).count() == 0:
        # Seed some mock orders for restaurant 1
        order1 = models.Order(restaurant_id=1, customer_name="Alice Smith", total_price=32.50, status="Pending")
        order2 = models.Order(restaurant_id=1, customer_name="Bob Jones", total_price=18.99, status="Pending")
        order3 = models.Order(restaurant_id=1, customer_name="Charlie Brown", total_price=45.00, status="Accepted")
        
        db.add_all([order1, order2, order3])
        db.commit()
        
        item1 = models.OrderItem(order_id=order1.id, item_name="Classic Cheeseburger", quantity=2, price=12.99)
        item2 = models.OrderItem(order_id=order1.id, item_name="Truffle Fries", quantity=1, price=6.52)
        item3 = models.OrderItem(order_id=order2.id, item_name="Spicy Chicken Sandwich", quantity=1, price=18.99)
        
        db.add_all([item1, item2, item3])
        db.commit()
class OrderCreateItem(BaseModel):
    item_name: str
    quantity: int
    price: float

class OrderCreate(BaseModel):
    restaurant_id: int
    customer_name: str
    total_price: float
    items: List[OrderCreateItem]

@app.post("/api/orders", response_model=OrderResponse)
def create_order(order: OrderCreate, db: Session = Depends(get_db)):
    new_order = models.Order(
        restaurant_id=order.restaurant_id,
        customer_name=order.customer_name,
        total_price=order.total_price,
        status="Pending"
    )
    db.add(new_order)
    db.commit()
    db.refresh(new_order)
    
    for item in order.items:
        new_item = models.OrderItem(
            order_id=new_order.id,
            item_name=item.item_name,
            quantity=item.quantity,
            price=item.price
        )
        db.add(new_item)
    db.commit()
    db.refresh(new_order)
    return new_order

@app.get("/api/orders/{order_id}", response_model=OrderResponse)
def get_order(order_id: int, db: Session = Depends(get_db)):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@app.get("/api/restaurant/{restaurant_id}/orders", response_model=List[OrderResponse])
def get_restaurant_orders(restaurant_id: int, db: Session = Depends(get_db)):
    orders = db.query(models.Order).filter(models.Order.restaurant_id == restaurant_id).all()
    return orders

@app.put("/api/orders/{order_id}/status")
def update_order_status(order_id: int, status_update: StatusUpdate, db: Session = Depends(get_db)):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    if status_update.status not in ["Pending", "Accepted", "Preparing", "Delivering", "Delivered", "Rejected"]:
        raise HTTPException(status_code=400, detail="Invalid status")
        
    order.status = status_update.status
    db.commit()
    db.refresh(order)
    return {"message": "Status updated successfully", "status": order.status}
