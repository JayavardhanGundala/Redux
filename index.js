import { createStore } from "redux";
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
const initial_state={
    noofcakes:10,
    noofice:10
}


const reducer=(state=initial_state,action)=>{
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
const store=createStore(reducer)
console.log("Initial sate",store.getState())
store.subscribe(()=>{
    console.log("update state",store.getState())
})
store.dispatch(oder_cake())
store.dispatch(re_stock(4))
store.dispatch(oder_ice())
store.dispatch(restore_ice(4))