from Main.DataBaseSetup import Users, AddUser, DbManger
from sqlalchemy import select
from Main.utils import generate_hash_password, verify_hash_password
from starlette.exceptions import HTTPException





async def create_user(db: DbManger, add: AddUser):
    try:
        result = await db.execute(select(Users).where(Users.email ==add.email))
        user = result.scalar_one_or_none()
        if user:
            raise HTTPException(
                detail="user already exist",
                status_code=400
            )

        else:
            db.add(
                Users(
                    firstname=add.firstname,
                    lastname=add.lastname,
                    email= add.email,
                    password= generate_hash_password(add.password)
                )
            )
            
            await db.commit()
            await db.flush()
        return True
    except Exception:
        raise
    
    except Exception as e:
        await db.rollback()
        print(f"Unexpected error: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")
    
    
async def all_users(db: DbManger):
    result = await db.execute(select(Users))
    return result.scalars().all()


async def login_user(db: DbManger,email, password):
    result = await db.execute(select(Users).where(Users.email == email))
    user = result.scalar_one_or_none()
    if user:
        if verify_hash_password(password, hash_pass=user.password):
            return user
        raise HTTPException(
            detail="invalid password",
            status_code=400
        )
    raise HTTPException(
        detail="no user found",
        status_code=404
    )
        