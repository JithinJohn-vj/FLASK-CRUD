from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Allow React frontend
app.config["SQLALCHEMY_DATABASE_URI"] = "postgresql://jithin:mypassword@localhost:5432/mydb"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)

class Item(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(200))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

db.create_all()

# Get all items
@app.route("/items", methods=["GET"])
def get_items():
    items = Item.query.order_by(Item.created_at.desc()).all()
    return jsonify([{
        "id": i.id,
        "name": i.name,
        "description": i.description,
        "created_at": item.created_at.isoformat(),
        "updated_at": item.updated_at.isoformat() if item.updated_at else None
    } for i in items])

# Add item
@app.route("/items", methods=["POST"])
def add_item():
    data = request.json
    item = Item(name=data["name"], description=data.get("description", ""))
    db.session.add(item)
    db.session.commit()
    return jsonify({"message": "Item added successfully"})

# Update item
@app.route("/items/<int:id>", methods=["PUT"])
def update_item(id):
    data = request.json
    item = Item.query.get_or_404(id)
    item.name = data["name"]
    item.description = data.get("description", "")
    db.session.commit()
    return jsonify({"message": "Item updated successfully"})

# Delete item
@app.route("/items/<int:id>", methods=["DELETE"])
def delete_item(id):
    item = Item.query.get_or_404(id)
    db.session.delete(item)
    db.session.commit()
    return jsonify({"message": "Item deleted successfully"})

if __name__ == "__main__":
    app.run(debug=True)