import { BucketPlus } from 'icons'
import { EmptyStatePresentational } from 'ui-patterns'
import { BUCKET_TYPES } from './Storage.constants'

interface EmptyBucketStateProps {
  bucketType: keyof typeof BUCKET_TYPES
  className?: string
}

export const EmptyBucketState = ({
  bucketType,
  className,
}: EmptyBucketStateProps) => {
  const config = BUCKET_TYPES[bucketType]

  return (
    <EmptyStatePresentational
      icon={BucketPlus}
      title={`No ${config.singularName} buckets`}
      description="There are no storage buckets in this project yet."
      className={className}
    />
  )
}
