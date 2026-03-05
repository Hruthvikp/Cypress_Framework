class MarketDashboard {

MarketResearchButton(text){
    cy.get(text).click({force: true}) 
}
MarketDashboardButton(text){
    cy.get(text).click({force: true}) 
}
MarketDashboardHeader(text){
    cy.get(text).should("have.text","Market Dashboard")
}
AddNewDashboardButton(text){
    cy.get(text).should("be.enabled")
}
RevenueEstimatorProButton(text){
    cy.get(text).click({force: true})
}
SearchDashboardField(text){
    cy.get(text).click({force: true}).type("Shreys")
}
SelectDashboardSearchResult(text){
    cy.get(text).click({force: true})
}
UserDashboardHeader(text){
    cy.get(text).should("have.text","Shrey's Dashboard")
}
EstimateButton(text){
    cy.get(text).click({force: true})
}
DownloadPDFButton(text){
    cy.get(text).click({force: true})
}
DownLoadPDFButton1(text){
    cy.get(text).click({force: true})
}
PleaseSubscribeButton(text){
    cy.get(text).should("not.be.enabled")
}
}
export default MarketDashboard