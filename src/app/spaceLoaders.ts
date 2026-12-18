import type { LoaderFunctionArgs } from 'react-router-dom'
import { LoaderRandomNickname } from '../entities/nicknames/loader/loader.random.nickname'
import { LoaderSpaceTastesCollection } from '../entities/taste/loader/loader.space.tastes.collection'
import { LoaderSpaceHome } from '@/entities/space/loader/loader.space.home'
import { LoaderSpaceInfo } from '@/entities/space/loader/loader.space.info'
import { LoaderMyProfile } from '@/entities/profile/loader/loader.my.profile'
import { LoaderSpaceProfiles } from '@/entities/profile/loader/loader.space.profiles'

export const spaceLoaders = {
    nickname: () => LoaderRandomNickname(),
    info: ({ params }: LoaderFunctionArgs) => LoaderSpaceInfo(params.roomId!),
    profile: ({ params }: LoaderFunctionArgs) => LoaderMyProfile(params.roomId!),
    tastes: ({ params }: LoaderFunctionArgs) => LoaderSpaceTastesCollection(params.roomId!),
    home: ({ params }: LoaderFunctionArgs) => LoaderSpaceHome(params.roomId!, params.meetingId!),
    voting: async ({ params }: LoaderFunctionArgs) => {
        await Promise.all([LoaderSpaceInfo(params.roomId!), LoaderSpaceProfiles(params.roomId!)])
    },
}
