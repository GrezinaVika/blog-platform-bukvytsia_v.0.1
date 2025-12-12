class NotFoundError(Exception):
    """Raised when a resource is not found"""
    def __init__(self, message: str = "Resource not found"):
        self.message = message
        super().__init__(self.message)


class ValidationError(Exception):
    """Raised when validation fails"""
    def __init__(self, message: str = "Validation error"):
        self.message = message
        super().__init__(self.message)


class UnauthorizedError(Exception):
    """Raised when user is not authorized"""
    def __init__(self, message: str = "Unauthorized"):
        self.message = message
        super().__init__(self.message)


class ConflictError(Exception):
    """Raised when there's a conflict (e.g., duplicate entry)"""
    def __init__(self, message: str = "Conflict error"):
        self.message = message
        super().__init__(self.message)


class ForbiddenError(Exception):
    """Raised when user doesn't have permission"""
    def __init__(self, message: str = "Forbidden"):
        self.message = message
        super().__init__(self.message)

