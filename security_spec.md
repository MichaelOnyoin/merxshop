# Security Specification for Merxpress 2.0

## 1. Data Invariants
- An order must have a valid `userId` matching the authenticated user.
- A product must have a positive price and stock.
- User profiles can only be modified by the owner.
- Products can only be created/modified by an admin (identified by a specificUID or role).

## 2. The Dirty Dozen Payloads (Rejection Tests)

1. **Identity Spoofing**: Attempt to create an order with another user's UID.
2. **Price Poisoning**: Attempt to create a product with a negative price.
3. **Ghost Field Injection**: Adding an `isAdmin: true` field to a regular user profile.
4. **Relationship Orphan**: Creating an order referring to a non-existent user.
5. **PII Leak**: A user attempting to read the private details of another user's order.
6. **Stock Manipulation**: Attempting to set product stock to -1.
7. **Role Escalation**: A user trying to update their own `role` field to 'admin'.
8. **Invalid ID Poisoning**: Using a 2KB string as a product ID.
9. **Timestamp Spoofing**: Sending a manual `createdAt` string instead of `request.time`.
10. **State Skipping**: Updating an order status from 'pending' directly to 'delivered' without passing through 'processing'.
11. **Bulk Scrape**: A user attempting a blanket list query on all orders without a `where` clause on `userId`.
12. **Shadow Field Persistence**: Attempting to update a product but including a hidden tracking field not in the schema.

## 3. Test Runner Concept (firestore.rules.test.ts)
We will verify that:
- `create` on `/orders/` fails if `request.resource.data.userId != request.auth.uid`.
- `update` on `/users/{userId}` fails if `request.resource.data.diff(resource.data).affectedKeys().hasAny(['role'])`.
- `list` on `/orders/` fails unless queried with `where("userId", "==", auth.uid)`.
