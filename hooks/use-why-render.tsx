import isEqual from 'lodash.isequal'
import { useEffect, useRef } from 'react'

export default function useWhyRender<T>(label: string, dependencies: T[]) {
    const prevDependencies = useRef<T[]>([])

    useEffect(() => {
        const changedDependencies = dependencies
            .map((dep, index) => {
                if (!isEqual(dep, prevDependencies.current[index])) {
                    return {
                        from: prevDependencies.current[index],
                        index,
                        to: dep,
                    }
                }
                return null
            })
            .filter((change) => change !== null)

        if (changedDependencies.length > 0) {
            console.log('Why Render?', label, changedDependencies)
        } else {
            console.log(`No changes detected for ${label}`)
        }

        prevDependencies.current = dependencies
    }, [label, dependencies])
}
