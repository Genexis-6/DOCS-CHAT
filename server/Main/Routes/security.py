from fastapi import APIRouter, Depends, Response, Request
from starlette.exceptions import HTTPException
from starlette.responses import JSONResponse
from Main.DataBaseSetup.Crud import (
    create_user, AddUser, DbManger, all_users, login_user, get_user_details
)
from Main.DataBaseSetup import UserDetails
from fastapi.security import OAuth2PasswordRequestForm
from Main.utils import generate_access_token, generate_refresh_token, verify_auth_token
from datetime import timedelta
from typing import Annotated

security = APIRouter(
    tags=['security'],
    responses={
        404 :{
            "message":"not found"
        }
    },
    prefix="/security")




@security.post("/registration")
async def registration(db: DbManger, add: AddUser):
    if add.confirm_password != add.password:
        raise HTTPException(
            detail="password must match with confirm password",
            status_code=403
        )
    if await create_user(db=db, add=add):
        return JSONResponse(
            status_code=201,
            content="user created successfully")
    raise HTTPException(
        status_code=400,
        detail="error creating user "
    ) 
 
 
@security.get("/testing")
async def testing(db: DbManger):
    return await all_users(db)

@security.post("/token")
async def auth_user(db: DbManger, response: Response, login: OAuth2PasswordRequestForm = Depends()):
    user = await login_user(db, email=login.username,password=login.password)
    if not user:
        raise HTTPException(
            status_code=401,
            detail="invalid email or password"
        )
    try:
        access_token = generate_access_token(
            user_email=user.email,
            user_id=user.id,
            exp_time=timedelta(minutes=30)
        )
        
        refresh_token = generate_refresh_token(
            user_email=user.email,
            user_id=user.id
        )
        
        response.set_cookie("refresh_token", value=refresh_token, httponly=True, secure=True, samesite="none")
        return {
            "access_token": access_token,
            "token_type": "Bearer"
        }
    except Exception as e:
        raise HTTPException(
            detail=f"error due to {e}",
            status_code=500
        )
    
@security.get("/refresh_token")
async def new_access_token(request: Request):
    get_refresh_token = request.cookies.get("refresh_token")
    
    if not get_refresh_token:
        raise HTTPException(
            status_code=401,
            detail="user not authenticated, no refresh token found"
        )
        
    try:
        user = await verify_auth_token(get_refresh_token)
        exp_time = timedelta(minutes=30)
        access_token = generate_access_token(
            user_email=user.get("user_email"),
            user_id=user.get("user_id"),
            exp_time= exp_time
        )
        return {
            "access_token": access_token,
            "token_type": "Bearer"
        }
    except Exception as e:
        raise HTTPException(
            detail=f"error generating new token due to {e}",
            status_code=500
        )
        
        
@security.get("/user_details", response_model=UserDetails)
async def get_current_user(db: DbManger, current_user: Annotated[dict, Depends(verify_auth_token)]):
    user = await get_user_details(db, current_user.get("user_email"))
    if user:
        return user
    raise HTTPException(
        detail="no user found",
        status_code=404
    )