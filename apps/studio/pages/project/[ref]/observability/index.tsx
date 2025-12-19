import { useRouter } from 'next/router'
import { useEffect } from 'react'

import { useParams } from 'common'
import DefaultLayout from 'components/layouts/DefaultLayout'
import ObservabilityLayout from 'components/layouts/ObservabilityLayout/ObservabilityLayout'
import { useContentQuery } from 'data/content/content-query'
import type { NextPageWithLayout } from 'types'
import { LogoLoader } from 'ui'

export const UserReportPage: NextPageWithLayout = () => {
  const router = useRouter()
  const { ref } = useParams()

  const {
    isPending: isLoading,
    isSuccess,
    data,
  } = useContentQuery({
    projectRef: ref,
    type: 'report',
  })

  useEffect(() => {
    if (!isSuccess) return

    const reports = data.content
      .filter((x) => x.type === 'report')
      .sort((a, b) => a.name.localeCompare(b.name))
    if (reports.length >= 1) router.push(`/project/${ref}/observability/${reports[0].id}`)
    if (reports.length === 0) router.push(`/project/${ref}/observability/api-overview`)
  }, [isSuccess, data, router, ref])

  return (
    <div className="h-full w-full">
      {isLoading && <LogoLoader />}
    </div>
  )
}

UserReportPage.getLayout = (page) => (
  <DefaultLayout>
    <ObservabilityLayout>{page}</ObservabilityLayout>
  </DefaultLayout>
)

export default UserReportPage
