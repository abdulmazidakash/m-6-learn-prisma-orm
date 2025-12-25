import { prisma } from "./lib/prisma";

async function run(){
    // const createUser = await prisma.user.create({
    //     data: {
    //         name:'firoz',
    //         email: 'firoz@example.com'
    //     }
    // });
    // console.log('Created User:===>' , createUser)

    // create post for user id = 1
    // const createPost = await prisma.post.create({
    //     data: {
    //         title: 'This is a Title',
    //         content: 'This is the content of the post',
    //         authorId: 1
    //     }
    // });

    // console.log('Created Post: ', createPost);

    // create profile
    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio: 'web developer at ph',
    //         userId: 1
    //     }
    // });
    // console.log('Created Profile: ', createdProfile)

    // retrieve all user
    // const users= await prisma.user.findMany({
    //     // include: {
    //     //     posts: true,
    //     //     profiles: true
    //     // }
    //     select:{
    //         id: true,
    //         name: true,
    //         email: true,
    //         posts: true,
    //         profiles: true
    //     }
    // });
    // // console.log(users)
    // console.dir(users, { depth: Infinity})


    // updated user
    // const updateUser = await prisma.profile.update({
    //     where: {
    //         userId: 1
    //     },
    //     data: {
    //         bio: 'Web developer & mentor',
    //         dateOfBirth: '2025-12-25T08:07:19.563Z'
    //     },
    //     select: {
    //         id: true,
    //         bio: true,
    //         user: {
    //             select: {
    //                 name: true,
    //                 email: true
    //             }
    //         }
    //     }
    // });

    // console.log('update User', updateUser)

    // delete user ===================
    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id: 2
    //     }
    // });

    // console.log('delete user: ', deleteUser)


    // get user by id
    // const getUserById = await prisma.user.findUnique({
    //     where: {
    //         id: 2
    //     },
    //     include: {
    //         posts: true,
    //         profiles: true,
    //     }
    // });

    // console.log('get user by id: ', getUserById);



    // upsert ======================
    const upsertUser = await prisma.user.upsert({
        where: {
            email: 'firoz@example.com'
        },
        update: {
            name: 'Firoz 2'
        },
        create: {
            name: 'Firoz 3',
            email: 'firoz@example.com'
        }
    });

    console.log('upsert user: ', upsertUser)
};

run();