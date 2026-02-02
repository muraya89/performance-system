<script setup>
const props = defineProps({
    headers: {
        type: Array,
        default: () => [
            { label: 'Name', key: 'user.name' },
            { label: 'Email', key: 'user.email' },
            { label: 'Phone Number', key: 'user.phone_number' },
            { label: 'No. of events', key: 'user.events_count' },
            { label: 'Action', key: 'view_events' },
        ]
    },
    table_content: {
        type: Array,
        default: []
    }
})

</script>

<template>
     <table class="table table-borderless table-striped primary-table">
                <thead>
                    <tr>
                        <th scope="col" class="fs-12 fw-700 text-dark-200 text-capitalize px-12 py-12" v-for="(value, i) in Object.values(headers)" :key="i" >
                            <div class="d-flex align-items-center">
                                {{ value.label }}
                            </div>
                        </th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(row) in table_content" :key="row.id" class="text-black">
                        <td class="text-black pl-12 fs-14" v-for="(key,index) in Object.values(headers)" :key="index">
                            <slot :name="`column-${key.key}`" :row="row" :value="row[key]">
                                <div class="d-flex">
                                    <img :src="row.image" alt="" v-if="row.image && index === 0" style="width: 36px; height: 36px;" class="align-self-center mx-2"/>
                                    <div class="d-flex flex-column p-2">
                                        {{ row[key.key] }}
                                    </div>
                                </div>
                            </slot>
                        </td>
                    </tr>
                </tbody>
            </table>
</template>