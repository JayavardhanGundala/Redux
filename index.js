import { createStore,bindActionCreators,combineReducers } from "redux";
const calkodered="cale_odered"
const restock="restock"
const icecremeodered="odered_ice"
const icecremerestock="restock_ice"

function oder_cake(){
    return{
        type:calkodered
    }
}

function re_stock(q=1){
    return {
        type:restock,
        qau:q
    }
}
function oder_ice(q=1){
    return{
        type:icecremeodered,
        qau:q
    }
}
function restore_ice(q=1){
    return{
        type:icecremerestock,
        qau:q
    }
}
const initial_cake={
    noofcakes:10
}
const initial_Ice={
    noofice:10
}


const cake_reducer=(state=initial_cake,action)=>{
    switch(action.type){
        case calkodered:
            return {
                ...state,
                noofcakes:state.noofcakes-1
            }
        case restock:
            return{
                ...state,
                noofcakes:state.noofcakes+action.qau
                
            }
        default:
            return state
    }
}
const ice_reducer=(state=initial_Ice,action)=>{
    switch(action.type){
        case icecremeodered:
            return {
                ...state,
                noofice:state.noofice-1
            }
        case icecremerestock:
            return{
                ...state,
                noofice:state.noofice+action.qau
                
            }
        default:
            return state
    }
}

const rootReducer=combineReducers({
    cake:cake_reducer,
    ice:ice_reducer

})
const store=createStore(rootReducer)
console.log("Initial sate",store.getState())
store.subscribe(()=>{
    console.log("update state",store.getState())
})
const action=bindActionCreators({oder_cake,re_stock,oder_ice,restore_ice},store.dispatch)
action.oder_cake()
action.re_stock(4)
action.oder_ice()
action.restore_ice(4)