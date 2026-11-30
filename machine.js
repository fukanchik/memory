'use strict';

const UNALLOCATED = 0;
const ALLOCATED = 1;  // allocated, no value
const ASSIGNED = 2;  // allocated, has value

function* varcount() {
    var ret=0;
    while(true) {
        yield ret++;
    }
}

var varIdGenerator = varcount();

function Variable(name, typeName, addr, size, value)
{
    this.id=varIdGenerator.next().value;
    this.name=name;
    this.typeName=typeName;
    this.addr=addr;
    this.size=size;
    this.value=value;
}

function MemCell()
{
    this.state = UNALLOCATED;
    this.value = 0x00; // FIXME - random or 0xEE or something!
}

function Machine(/*memsize, bitness*/) {
    this.memsize = 256;
    this.bitness = 8;
    this.memory = [];

    this.reset();
}

Machine.prototype.reset = function() {
    for (let i=0;i<this.memsize;++i) {
        this.memory[i] = new MemCell();
    }

    this.variables = [];
};

Machine.prototype.getVariable = function(varName)
{
    for (let i = 0; i < this.variables.length; ++i) {
        const variable = this.variables[i];
        if(variable.name != varName) continue;
        return variable;
    }

    throw "Variable not found " + varName;
};

Machine.prototype.variableExists = function(varName)
{
    for (let i = 0; i < this.variables.length; ++i) {
        const variable = this.variables[i];
        if(variable.name != varName) continue;
        return true;
    }
    return false;
};

Machine.prototype.poke = function(addr, val) {
    this.memory[addr].value = val;
    this.memory[addr].state = ASSIGNED;
};

function checkUnallocated(mem, addr, size) {
    for (let i=addr;i<addr+size;++i) {
        if(mem[i].state != UNALLOCATED) {
            return false;
        }
    }
    return true;
}

Machine.prototype.allocate = function(size) {
    for (let i=0; i <= (this.memsize - size); ++i) {
        if (checkUnallocated(this.memory, i, size)) {
            for (let j=i;j<i+size;++j) {
                this.memory[j].state=ALLOCATED;
            }

            return i;
        }
    }

    throw "Can't allocate " + size;
};
